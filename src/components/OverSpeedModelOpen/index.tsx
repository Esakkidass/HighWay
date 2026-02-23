import React, { useEffect, useState } from 'react';
import {
    Modal, Button, Text, FormControl, Box, VStack, Row,
} from 'native-base';
import TextInput from '../TextInput';
import CustomDropDown from '../DropDown';
import Geolocation, { GeolocationError } from '@react-native-community/geolocation';
import LottieView from 'lottie-react-native';
import success from '../../assets/lottie/successfully-done.json';
import { LoadingOverlay, UploadComponent } from '..';
import apis from '../../apis';
import { useIsFocused } from '@react-navigation/native';
import { Controller, useForm } from 'react-hook-form';
import { ToastAndroid } from 'react-native';
import useLocationContext from '../../hooks/useLocation';


const ModelOpen = ({ showModal, setShowModal }: any) => {
    const location = useLocationContext();
    const { control, handleSubmit,formState:{errors}} = useForm();
//     const {
//   control,
//   handleSubmit,
//   formState: { errors },
// } = useForm();
    const isFocused = useIsFocused();
    const [vehiclePhoto, setVehiclePhoto] = useState('');
    const [SectorDirection, setSectorDirection] = useState([]);
    const [vehicleTypeOptions, setVehicleTypeOptions] = useState([]);
    const [vehicleTypeToBrand, setvehicleTypeToBrand] = useState([]);
    const [VehicleColor, setVehicleColor] = useState([]);
    const [selectedVehicleType, setSelectedVehicleType] = useState('');
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    // const { formState: { errors } } = useForm();


    useEffect(() => {
        async function fetchLocation() {
            const loc = await location.fetchLocationDetails();
            console.log('Location over  Model:', loc);
            setGeoLat(loc?.location?.latitude || '');
            setGeoLon(loc?.location?.longitude || '');
        }
        fetchLocation();
    }, [location]);


   const getOptionValues = async () => {
    setIsLoading(true);
    try {
      const [, directionRes] = await apis.parkedSectorDirection();
      setSectorDirection(directionRes?.data?.list || []);

      const [, vehicleTypeRes] = await apis.vehicalTypeDropdown();
      setVehicleTypeOptions(vehicleTypeRes?.data?.list || []);

      const [, colorRes] = await apis.VehicleColors();
      setVehicleColor(colorRes?.data?.list || []);
    } catch (e) {
      console.error('Dropdown fetch error', e);
    } finally {
      setIsLoading(false);
    }
  };

    useEffect(() => {
        if (isFocused && showModal) {
            getOptionValues();
        }
    }, [isFocused, showModal]);
    const onError = (errors: any) => {
  const fieldNames: Record<string, string> = {
    sectorDirection: 'Direction',
    vehicleType: 'Vehicle Type',
    vehicleBrand: 'Vehicle Brand',
    vehicleNumber: 'Vehicle Number',
    dlNumber: 'DL Number',
    driverName: 'Driver Name',
    contactNumber: 'Contact Number',
    designation: 'Designation',
    vehicleColor: 'Vehicle Color',
  };

  const firstErrorKey = Object.keys(errors)[0];
  if (firstErrorKey) {
    const fieldName = fieldNames[firstErrorKey] || firstErrorKey;
    ToastAndroid.show(`${fieldName} is required`, ToastAndroid.SHORT);
    }
};


    const onSubmit = async (data: any) => {
         if (!vehiclePhoto) {
                    ToastAndroid.show('Photo is required', ToastAndroid.SHORT);
                    return;
                }
        setError('');
        setIsLoading(true);
        if (!geoLat || !geoLon) {
            setIsLoading(false);
            setError('Location not fetched. Try again.');
            ToastAndroid.show('Location not fetched. Try again.', ToastAndroid.SHORT);
            return;
        }

        const fullData = {
            actionTaken: data.actionTaken,
            carImg: vehiclePhoto,
            direction: direction,
            dlNumber: data.dlNumber,
            driverName: data.driverName,
            driverNumber: data.contactNumber,
            echallandetails: '',
            geoLat: geoLat,
            geoLon: geoLon,
            vColor: data.vehicleColor,
            vDestination: data.designation,
            vName: data.vehicleBrand,
            vNumber: data.vehicleNumber,
            vType: data.vehicleType,
        };
        console.log('Submitted: ===>>>', fullData);

        const jsonToFormData = (json: any) => {
            const formData = new FormData();
            Object.keys(json).forEach((key) => {
                const value = json[key];
                if ((key === 'carImg' || key === 'driverImg') && value) {
                    formData.append(key, {
                        uri: value,
                        type: 'image/jpeg',
                        name: `${key}.jpg`,
                    });
                } else if (value !== undefined && value !== null) {
                    formData.append(key, String(value));
                }
            });
            return formData;
        };

        const dataa = jsonToFormData(fullData);
        const [res, response] = await apis.OverSpeedRiskyDriveAdd(dataa);
        try {
            if (res === 200 && response?.code === 'success') {
                ToastAndroid.show('Vehicle Submitted Successfully', ToastAndroid.SHORT);
                setIsSubmitted(true);
                setTimeout(() => {
                    setIsSubmitted(false);
                    setShowModal(false);
                }, 2000);
            } else {
                console.error('Submission error:', response);
                setError(response?.message || 'Submission failed. Check required fields.');
                ToastAndroid.show('Submission failed. Check required fields.', ToastAndroid.LONG);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };


    return (
        isLoading ? (
            <LoadingOverlay isLoading={true} label="Loading..." spinnerColor={'blue.600'} />) :
           ( <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
                <Modal.Content maxWidth="100%" width="90%">
                    <Modal.CloseButton />
                    <Modal.Header>
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>Over Speeding / Risky Driving</Text>
                    </Modal.Header>

                    <Modal.Body>
                        {error && typeof error === 'string' && (
                            <Box bg="red.100" borderRadius="md" p={2} mb={2}>
                                <Text color="red.600" fontWeight="bold">{error}</Text>
                            </Box>
                        )}

                        {error && typeof error === 'object' && (
                            <Box bg="red.100" borderRadius="md" p={2} mb={2}>
                                {Object.entries(error).map(([key, value]) => (
                                    <Text key={key} color="red.600" fontWeight="bold">
                                        {value}
                                    </Text>
                                ))}
                            </Box>
                        )}


                        {isSubmitted ? (
                            <Box alignItems="center" justifyContent="center" height={300}>
                                <LottieView source={success} autoPlay loop={false} style={{ width: 200, height: 200 }} />
                                <Text mt={4} fontSize="md" fontWeight="bold" color="green.500">
                                    Submitted Successfully!
                                </Text>
                            </Box>
                        ) : (
                            <VStack space={3}>
                                <FormControl isRequired>
                                    <Controller
                                        name="sectorDirection"
                                        control={control}
                                         rules={{ required: true }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Direction"

                                                    listItem={
                                                                SectorDirection.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : SectorDirection
                                                            }
                                                onSelect={(v: any) => {
                                                    setDirection(v?.id);
                                                    onChange(v?.name);
                                                }}
                                            />
                                        )}
                                    />
                                </FormControl>
                                <Row justifyContent="space-between" space={4}>
                                    <Box flex={1} ml={2}>
                                        <UploadComponent
                                            tittle="Vehicle Photo"
                                            onUpload={(imageUri: string | null) => setVehiclePhoto(imageUri || '')}
                                        />
                                    </Box>
                                </Row>

                                <FormControl isRequired>
                                    <Controller
                                        name="vehicleType"
                                        control={control}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Vehicle Type"

                                                    listItem={
                                                                vehicleTypeOptions.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : vehicleTypeOptions
                                                            }
                                                 rules={{ required: true }}
                                                onSelect={async (v: any) => {
                                                    setSelectedVehicleType(v?.id);
                                                    onChange(v?.id);
                                                    if (v?.id) {
                                                        const [, brandRes] = await apis.vehicalTypeToBrand(v?.id);
                                                        setvehicleTypeToBrand(brandRes?.data?.list || []);
                                                    }
                                                }}
                                            />
                                        )}
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <Controller
                                        name="vehicleBrand"
                                        control={control}
                                         rules={{ required: true }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Vehicle Brand"
                                                    listItem={
                                                                vehicleTypeToBrand.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : vehicleTypeToBrand
                                                            }
                                                onSelect={(v) => onChange(v?.id)}
                                            />
                                        )}
                                    />
                                </FormControl>
<FormControl isRequired isInvalid={!!errors.vehicleNumber}>
  <Controller
    name="vehicleNumber"
    control={control}
    rules={{
      required: 'Vehicle number is required',
      maxLength: {
        value: 30,
        message: 'Maximum 30 characters allowed',
      },
      pattern: {
        value: /^[A-Z0-9]+$/i, // Allows only alphanumeric characters (case-insensitive)
        message: 'Only letters and numbers are allowed',
      },
    }}
    render={({ field: { value, onChange, onBlur } }) => (
      <>
        <TextInput
          maintitle="Vehicle Number"
          label="Enter vehicle number"
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          maxLength={30} // UI limit
          asterisk
        />
        {errors.vehicleNumber && (
          <FormControl.ErrorMessage>
            {errors.vehicleNumber.message}
          </FormControl.ErrorMessage>
        )}
      </>
    )}
  />
</FormControl>






                                <FormControl isRequired>
                                    <Controller
                                        name="vehicleColor"
                                        control={control}
                                         rules={{ required: true }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Vehicle Color"
                                                // listItem={VehicleColor}
                                                    listItem={
                                                                VehicleColor.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : VehicleColor
                                                            }
                                                  rules={{ required: true }}
                                                onSelect={(v) => onChange(v?.id)}
                                                customRenderItem={(item) => (
                                                    <Row alignItems="center">
                                                        <Box width={4} height={4} borderRadius={4} bgColor={item.code} borderWidth={1} borderColor="#ccc" mr={2} />
                                                        <Text>{item.name}</Text>
                                                    </Row>
                                                )}
                                            />
                                        )}
                                    />
                                </FormControl>
                            </VStack>
                        )}
                        {error && typeof error === 'string' && (
                            <Box bg="red.100" borderRadius="md" p={2} mb={2}>
                                <Text color="red.600" fontWeight="bold">{error}</Text>
                            </Box>
                        )}

                        {error && typeof error === 'object' && (
                            <Box bg="red.100" borderRadius="md" p={2} mb={2}>
                                {Object.entries(error).map(([key, value]) => (
                                    <Text key={key} color="red.600" fontWeight="bold">
                                        {value}
                                    </Text>
                                ))}
                            </Box>
                        )}


                    </Modal.Body>

                    <Modal.Footer>
                        {!isSubmitted && (
                            <Button.Group space={2} width="100%" justifyContent="flex-end">
                                <Button variant="outline" bg="primary.0" onPress={() => setShowModal(false)} flex={1} mr={2} borderRadius={'10'}>
                                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Cancel</Text>
                                </Button>
                                <Button colorScheme="primary" bg="primary.0" onPress={handleSubmit(onSubmit,   (errors) => {
                                                                                const firstErrorKey = Object.keys(errors)[0];
                                                                                const message = `${firstErrorKey} is required`;
                                                                                ToastAndroid.show(message, ToastAndroid.SHORT);
                                                                            })} flex={1} ml={2} borderRadius={'10'}>
                                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Submit</Text>
                                </Button>
                            </Button.Group>
                        )}
                    </Modal.Footer>
                </Modal.Content>
            </Modal>
           )
    );
};

export default ModelOpen;

