import React, { useEffect, useState } from 'react';
import {
    Modal, Button, Text, FormControl, Box, VStack, Row, Toast,
} from 'native-base';
import TextInput from '../TextInput';
import CustomDropDown from '../DropDown';
import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, ScrollView, ToastAndroid } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import LottieView from 'lottie-react-native';
import success from '../../assets/lottie/successfully-done.json';
import apis from '../../apis';
import { useIsFocused } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { navigation } from '../../routers/navigation';
import { LoadingOverlay, UploadComponent } from '..';
import useLocationContext from '../../hooks/useLocation';

const ModelOpen = ({ showModal, setShowModal }) => {
    const location = useLocationContext();
    const isFocused = useIsFocused();
    const [Action, setAction] = useState([]);
    const [VehicleColor, setVehicleColor] = useState([]);
    const [SectorDirection, setSectorDirection] = useState([]);
    const [vehiclePhoto, setVehiclePhoto] = useState('');
    const [driverPhoto, setDriverPhoto] = useState('');
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [vehicleTypeOptions, setVehicleTypeOptions] = useState([]);
    const [selectedVehicleType, setSelectedVehicleType] = useState('');
    const [vehicleTypeToBrand, setvehicleTypeToBrand] = useState([]);
    const [selectedActionId, setSelectedActionId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const { control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            driverName: '',
            dlNumber: '',
            contactNumber: '',
            vehicleNumber: '',
            actionTaken: '',
            vehicleColor: '',
            vehicleName: '',
            vehicleType: '',
            vehicleBrand: '',
            sectorDirection: '',
            designation: '',
        },
    });

    useEffect(() => {
        async function fetchLocation() {
            const loc = await location.fetchLocationDetails();
            console.log('Location Model Open:', loc);
            setGeoLat(loc?.location?.latitude || '');
            setGeoLon(loc?.location?.longitude || '');
        }
        fetchLocation();
    }, [location]);

    const getOptionValues = async () => {

    try {
        const [, actionRes] = await apis.actionTakenOptionDropdown();
        setAction(actionRes?.data?.list || []);

        const [, vehicleTypeRes] = await apis.vehicalTypeDropdown();
        setVehicleTypeOptions(vehicleTypeRes?.data?.list || []);

        if (selectedVehicleType) {
            const [, brandRes] = await apis.vehicalTypeToBrand(selectedVehicleType);
            setvehicleTypeToBrand(brandRes?.data?.list || []);
        } else {
            setvehicleTypeToBrand([]); // Clear if no selection
        }

        const [, colorRes] = await apis.VehicleColors();
        setVehicleColor(colorRes?.data?.list || []);

        const [, directionRes] = await apis.parkedSectorDirection();
        setSectorDirection(directionRes?.data?.list || []);
    } catch (error) {
        console.error('Failed to fetch dropdown data:', error);
    } finally {
        setIsLoading(false); // Stop loading
    }
};

useEffect(() => {
    getOptionValues();
}, [isFocused, selectedVehicleType]);



    const requestCameraPermission = async () => {
        try {
            const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        } catch (err) {
            console.warn(err);
            return false;
        }
    };

    const onSubmit = async (data) => {
        if (!vehiclePhoto || !driverPhoto) {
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

        if (!vehiclePhoto || !driverPhoto) {
            ToastAndroid.show('Please capture both driver and vehicle photo.', ToastAndroid.SHORT);
            return;
        }

        const fullData = {
            actionTaken: data.actionTaken,
            carImg: vehiclePhoto,
            direction: direction,
            dlNumber: data.dlNumber,
            driverImg: driverPhoto,
            driverName: data.driverName,
            driverNumber: data.contactNumber,
            echallandetails: data.echallendetails,
            geoLat: geoLat,
            geoLon: geoLon,
            vColor: data.vehicleColor,
            vDestination: data.designation,
            vName: data.vehicleBrand,
            vNumber: data.vehicleNumber,
            vType: data.vehicleType,
        };

        const jsonToFormData = (json) => {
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
        const [res, response] = await apis.parkedVechicals(dataa);

        try {
            if (res === 200) {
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
            <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
                <Modal.Content width="90%">
                    <Modal.CloseButton />
                    <Modal.Header>
                        <Text fontSize="16" fontWeight="bold">Parked Vehicles Catcher Page</Text>
                    </Modal.Header>
                    <Modal.Body>
                        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 90 }}>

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
                                    <Text mt={4} fontWeight="bold" color="green.500">Submitted Successfully!</Text>
                                </Box>
                            ) : (
                                <VStack space={3}>
                                    <FormControl isRequired isInvalid={!!errors.sectorDirection}>
                                        <Controller
                                            name="sectorDirection"
                                            control={control}
                                            rules={{ required: 'Sector direction is required' }}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Sector Direction"
                                                        listItem={
                                                                SectorDirection.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : SectorDirection
                                                            }
                                                    onSelect={(v) => {
                                                        setDirection(v?.id);
                                                        onChange(v?.name);
                                                    }}
                                                />
                                            )}
                                        />
                                    </FormControl>

                                    <Row justifyContent="space-between" space={3}>
                                        <Box flex={1} mr={2}>
                                            <UploadComponent
                                                tittle="Driver Photo"
                                                onUpload={(uri) => setDriverPhoto(uri || '')}
                                            />
                                        </Box>
                                        <Box flex={1} ml={2}>
                                            <UploadComponent
                                                tittle="Vehicle Photo"
                                                onUpload={(uri) => setVehiclePhoto(uri || '')}
                                            />
                                        </Box>
                                    </Row>

                                    <FormControl isRequired isInvalid={!!errors.vehicleType}>
                                        <Controller
                                            name="vehicleType"
                                            control={control}
                                            rules={{ required: 'Vehicle type is required' }}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Vehicle Type"
                                                        listItem={
                                                                vehicleTypeOptions.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : vehicleTypeOptions
                                                            }
                                                    rules={{ required: true }}
                                                    onSelect={(v) => {
                                                        setSelectedVehicleType(v?.id);
                                                        onChange(v?.id);
                                                    }}
                                                />
                                            )}
                                        />
                                    </FormControl>

                                        <FormControl isRequired isInvalid={!!errors.vehicleBrand}>
                                            <Controller
                                                name="vehicleBrand"
                                                control={control}
                                                rules={{ required: true }}
                                                render={({ field: { onChange } }) => {
                                                    return (
                                                        <CustomDropDown
                                                            maintitle="Vehicle Brand"
                                                            listItem={
                                                                vehicleTypeToBrand.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : vehicleTypeToBrand
                                                            }
                                                            onSelect={(v) => onChange(v?.id)}
                                                        />
                                                    );
                                                }}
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
                                                    value: /^[A-Z0-9]+$/i,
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
                                                        maxLength={30}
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


                                    <FormControl isRequired >
                                        <Controller
                                            name="vehicleColor"
                                            control={control}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Vehicle Color"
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

                                    <FormControl isRequired>
                                        <Controller
                                            name="driverName"
                                            control={control}
                                            render={({ field: { value, onChange } }) => (
                                                <TextInput
                                                    maintitle="Driver Name"
                                                    label="Enter driver name"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    rules={{ required: true }}
                                                    asterisk
                                                />
                                            )}
                                        />

                                    </FormControl>

                                    <FormControl isRequired isInvalid={!!errors.dlNumber}>
                                        <Controller
                                            name="dlNumber"
                                            control={control}
                                            rules={{
                                                required: 'DL number is required',
                                                maxLength: {
                                                    value: 30,
                                                    message: 'Maximum 30 characters allowed',
                                                },
                                                pattern: {
                                                    value: /^[A-Z0-9]+$/i,
                                                    message: 'Only letters and numbers are allowed',
                                                },
                                            }}
                                            render={({ field: { value, onChange, onBlur } }) => (
                                                <TextInput
                                                    maintitle="Driver Driving Licence (DL) Number"
                                                    label="Enter DL number"
                                                    value={value}
                                                    maxLength={30}

                                                    onChangeText={onChange}
                                                    onBlur={onBlur}
                                                    asterisk
                                                />
                                            )}
                                        />
                                        {errors.dlNumber && (
                                            <FormControl.ErrorMessage>
                                                {errors.dlNumber.message}
                                            </FormControl.ErrorMessage>
                                        )}
                                    </FormControl>


                                    <FormControl isRequired >
                                        <Controller
                                            name="contactNumber"
                                            control={control}
                                            render={({ field: { value, onChange } }) => (
                                                <TextInput
                                                    maintitle="Driver Contact Number"
                                                    label="Enter contact number"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    rules={{ required: true }}
                                                    asterisk
                                                    keyboardType="phone-pad"
                                                    maxLength={10}
                                                />
                                            )}
                                        />
                                    </FormControl>

                                    <FormControl isRequired>
                                        <Controller
                                            name="designation"
                                            control={control}

                                            render={({ field: { value, onChange } }) => (
                                                <TextInput
                                                    maintitle="Destination Of the Vehicle"
                                                    label="Enter designation"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    rules={{ required: true }}
                                                    asterisk
                                                />
                                            )}
                                        />
                                    </FormControl>

                                    <FormControl isRequired isInvalid={!!errors.actionTaken}>
                                        <Controller
                                            name="actionTaken"
                                            control={control}
                                            rules={{ required: true }}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Action Taken"
                                                        listItem={
                                                                Action.length === 0
                                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                                    : Action
                                                            }
                                                    onSelect={(v) => {
                                                        setSelectedActionId(v?.id);
                                                        onChange(v?.id);
                                                    }}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                
                                    {selectedActionId === '4' && (
                                        <FormControl isRequired>
                                            <Controller
                                                name="echallendetails"
                                                control={control}
                                                rules={{ required: 'This field is required when action is 4' }}
                                                render={({ field: { value, onChange } }) => (
                                                    <TextInput
                                                        maintitle="E-Challan Entry"
                                                        label="Enter additional details"
                                                        value={value}
                                                        onChangeText={onChange}
                                                        asterisk
                                                    />
                                                )}
                                            />
                                        </FormControl>
                                    )}


                                    <Modal.Footer>
                                        {!isSubmitted && (
                                            <Button.Group space={2} width="100%" justifyContent="flex-end">
                                                <Button
                                                    variant="outline"
                                                    colorScheme="primary"
                                                    bg="primary.0"
                                                    onPress={() => navigation.goBack()}
                                                    flex={1}
                                                    mr={2}
                                                >
                                                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Cancel</Text>
                                                </Button>
                                                <Button
                                                    colorScheme="primary"
                                                    bg="#007bff"
                                                    onPress={() => {
                                                        handleSubmit(
                                                            onSubmit,
                                                            (errors) => {
                                                                const firstErrorKey = Object.keys(errors)[0];
                                                                const message = `${firstErrorKey} is required`;
                                                                ToastAndroid.show(message, ToastAndroid.SHORT);
                                                            }
                                                        )();
                                                    }}
                                                    flex={1}
                                                    ml={2}
                                                    borderRadius={'10'}
                                                >

                                                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Submit</Text>
                                                </Button>
                                            </Button.Group>
                                        )}
                                    </Modal.Footer>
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
                        </ScrollView>

                    </Modal.Body>
                </Modal.Content>
            </Modal>
    );
};

export default ModelOpen;
