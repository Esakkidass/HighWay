import Geolocation, { GeolocationError } from '@react-native-community/geolocation';
import { useIsFocused } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import {
    Box,
    Button,
    FormControl,
    Modal,
    Row,
    Text,
    VStack,
} from 'native-base';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, ToastAndroid } from 'react-native';
import { LoadingOverlay, UploadComponent } from '..';
import apis from '../../apis';
import success from '../../assets/lottie/successfully-done.json';
import CustomDropDown from '../DropDown';
import TextInput from '../TextInput';
import { showToast } from '../../utils/toastUtils';
import useLocationContext from '../../hooks/useLocation';

const ModelOpen = ({ showCatcherModal, setShowCatcherModal, sosid }: any) => {
    const location = useLocationContext();
    const isFocused = useIsFocused();
    const { control, handleSubmit, formState: { errors } } = useForm();
    const [vehiclePhoto, setVehiclePhoto] = useState('');
    const [driverPhoto, setDriverPhoto] = useState('');
    const [Action, setAction] = useState([]);
    const [SectorDirection, setSectorDirection] = useState([]);
    const [vehicleTypeOptions, setVehicleTypeOptions] = useState([]);
    const [VehicleColor, setVehicleColor] = useState([]);
    const [vehicleTypeToBrand, setvehicleTypeToBrand] = useState([]);
    const [selectedVehicleType, setSelectedVehicleType] = useState('');
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [selectedActionId, setSelectedActionId] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchLocation() {
            const loc = await location.fetchLocationDetails();
            setGeoLat(loc?.location?.latitude || '');
            setGeoLon(loc?.location?.longitude || '');
            console.log('Location catch:', loc);
        }
        fetchLocation();
    }, [location]);
    const getOptionValues = async () => {
        const [, directionRes] = await apis.parkedSectorDirection();
        setSectorDirection(directionRes?.data?.list || []);
        const [, vehicleTypeRes] = await apis.vehicalTypeDropdown();
        setVehicleTypeOptions(vehicleTypeRes?.data?.list || []);
        if (selectedVehicleType) {
            const [, brandRes] = await apis.vehicalTypeToBrand(selectedVehicleType);
            setvehicleTypeToBrand(brandRes?.data?.list || []);
        }
        const [, colorRes] = await apis.VehicleColors();
        setVehicleColor(colorRes?.data?.list || []);
        const [, actionRes] = await apis.actionTakenOptionDropdown();
        setAction(actionRes?.data?.list || []);
    };
    useEffect(() => {
        getOptionValues();
    }, [isFocused, selectedVehicleType]);

    const onSubmit = async (data: any) => {
        if (!vehiclePhoto || !driverPhoto) {
            ToastAndroid.show('Photo is required', ToastAndroid.SHORT);
            return;
        }
        console.log('Form data:', data);
        // if (!geoLat || !geoLon) {
        //     ToastAndroid.show('Location not fetched. Try again.', ToastAndroid.SHORT);
        //     return;
        // }
        const missingFields: string[] = [];

        if (!geoLat || !geoLon) { missingFields.push('Location'); }
        if (!direction) { missingFields.push('Direction'); }
        if (!driverPhoto) { missingFields.push('Driver Photo'); }
        if (!vehiclePhoto) { missingFields.push('Vehicle Photo'); }
        if (!data.vehicleType) { missingFields.push('Vehicle Type'); }
        if (!data.vehicleBrand) { missingFields.push('Vehicle Brand'); }
        if (!data.vehicleNumber) { missingFields.push('Vehicle Number'); }
        if (!data.driverName) { missingFields.push('Driver Name'); }
        if (!data.dlNumber) { missingFields.push('DL Number'); }
        if (!data.contactNumber) { missingFields.push('Driver Contact Number'); }
        if (!data.designation) { missingFields.push('Vehicle Destination'); }
        if (!data.vehicleColor) { missingFields.push('Vehicle Color'); }
        if (!data.actionTaken) { missingFields.push('Action Taken'); }

        if (missingFields.length > 0) {
            ToastAndroid.show(`${missingFields[0]} is required`, ToastAndroid.SHORT);
            return;
        }

        const fullData = {
            geoLat: geoLat || '',
            geoLon: geoLon || '',
            direction: direction || '',
            sosid: sosid || '',
            vType: data.vehicleType || '',
            echallandetails: data.echallandetails || '',
            vName: data.vehicleBrand,
            vNumber: data.vehicleNumber,
            vColor: data.vehicleColor,
            driverName: data.driverName,
            dlNumber: data.dlNumber,
            driverNumber: data.contactNumber,
            vDestination: data.designation,
            actionTaken: data.actionTaken,
            carImg: driverPhoto,
            driverImg: vehiclePhoto,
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

        const formData = jsonToFormData(fullData);
        try {
            setIsLoading(true);
            const [res, response] = await apis.OverSpeedCatcherPageAdd(formData);

            if (res === 200 && response?.code === 'success') {
                setError('');
                ToastAndroid.show('Vehicle Submitted Successfully', ToastAndroid.SHORT);
                setIsSubmitted(true);
                setTimeout(() => {
                    setIsSubmitted(false);
                    setShowCatcherModal(false);
                }, 2000);
            } else {
                const msg = response?.message;
                if (msg && typeof msg === 'object') {
                    const formattedMessage = Object.entries(msg)
                        .map(([key, value]) => `${key}: ${value}`)
                        .join('\n');

                    showToast({
                        message: formattedMessage,
                        type: 'failed',
                        duration: 3000,
                        placement: 'top',
                    });

                    setError(msg);
                } else {
                    const fallbackMessage = msg || 'Submission failed. Check required fields.';
                    showToast({
                        message: fallbackMessage,
                        type: 'failed',
                        duration: 3000,
                        placement: 'top',
                    });

                    setError(fallbackMessage);
                }
            }
        } catch (err) {
            console.error('Submission Error:', err);
            showToast({
                message: 'An unexpected error occurred. Please try again.',
                type: 'failed',
                duration: 3000,
                placement: 'top',
            });
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        isLoading ? <LoadingOverlay label="Loading" isLoading={true} spinnerColor={'blue.600'} /> :
            (<Modal isOpen={showCatcherModal} onClose={() => setShowCatcherModal(false)}>
                <Modal.Content maxWidth="100%" width="90%">
                    <Modal.CloseButton />
                    <Modal.Header>
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>Over Speeding / Risky Driving</Text>
                        <Text alignSelf={'center'} style={{ fontFamily: 'Poppins-SemiBold', fontSize: 14 }} color={'#C06A83'}>Catcher Page</Text>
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
                                    <Text mt={4} fontSize="md" fontWeight="bold" color="green.500">
                                        Submitted Successfully!
                                    </Text>
                                </Box>
                            ) : (
                                <VStack space={3}>
                                    <Controller
                                        name="sectorDirection"
                                        control={control}
                                        rules={{ required: 'Direction is required' }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Direction"

                                                listItem={
                                                    SectorDirection.length === 0
                                                        ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                        : SectorDirection
                                                }
                                                rules={{ required: true }}
                                                onSelect={(v: any) => {
                                                    setDirection(v?.id);
                                                    onChange(v?.name);

                                                }}
                                            />
                                        )}
                                    />
                                    <Row justifyContent="space-between" space={3}>
                                        <Box flex={1} mr={2}>
                                            <UploadComponent
                                                tittle="Driver Photo"
                                                onUpload={(imageUri: string | null) => setDriverPhoto(imageUri || '')}
                                            />
                                        </Box>
                                        <Box flex={1} ml={2}>
                                            <UploadComponent
                                                tittle="Vehicle Photo"
                                                onUpload={(imageUri: string | null) => setVehiclePhoto(imageUri || '')}
                                            />
                                        </Box>
                                    </Row>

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
                                                onSelect={(v: any) => {
                                                    setSelectedVehicleType(v?.id);
                                                    onChange(v?.id);
                                                }}
                                            />
                                        )}
                                    />
                                    <Controller
                                        name="vehicleBrand"
                                        control={control}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Vehicle Brand"
                                                rules={{ required: true }}

                                                listItem={
                                                    vehicleTypeToBrand.length === 0
                                                        ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                        : vehicleTypeToBrand
                                                }
                                                onSelect={(v) => onChange(v?.id)}
                                            />
                                        )}
                                    />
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


                                    <Controller
                                        name="vehicleColor"
                                        control={control}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Vehicle Color"
                                                rules={{ required: true }}
                                                listItem={VehicleColor}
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


                                    <Controller
                                        name="driverName"
                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field: { value, onChange } }) => (
                                            <TextInput
                                                maintitle="Driver Name"
                                                rules={{ required: true }}
                                                label="Enter driver name"
                                                value={value}
                                                onChangeText={onChange}
                                                asterisk
                                            />
                                        )}
                                    />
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


                                    <Controller
                                        name="contactNumber"
                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field: { value, onChange } }) => (
                                            <TextInput
                                                maintitle="Driver Contact Number"
                                                label="Enter contact number"
                                                value={value}
                                                rules={{ required: true }}
                                                onChangeText={onChange}
                                                asterisk
                                                maxLength={10}
                                                type="phone-pad"
                                            />
                                        )}
                                    />


                                    <Controller
                                        name="designation"
                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field: { value, onChange } }) => (
                                            <TextInput
                                                maintitle="Vehicle Destination"
                                                rules={{ required: true }}
                                                label="Enter Destination"
                                                value={value}
                                                onChangeText={onChange}
                                                asterisk
                                            />
                                        )}
                                    />


                                    <Controller
                                        name="actionTaken"
                                        control={control}
                                        rules={{ required: 'Action taken is required' }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Action Taken"
                                                rules={{ required: true }}
                                                listItem={
                                                    Action.length === 0
                                                        ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                        : Action
                                                }
                                                onSelect={(v: any) => {
                                                    setSelectedActionId(v?.id);
                                                    onChange(v?.id);
                                                }}
                                            />
                                        )}
                                    />

                                    {selectedActionId === '4' && (

                                        <Controller
                                            name="echallandetails"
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

                                    )}

                                </VStack>

                            )}
                        </ScrollView>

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
                                <Button
                                    variant="outline"
                                    bg="primary.0"
                                    onPress={() => setShowCatcherModal(false)}
                                    flex={1}
                                    mr={2}
                                    borderRadius="10"
                                >
                                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Cancel</Text>
                                </Button>
                                <Button colorScheme="primary" bg="primary.0" onPress={handleSubmit(onSubmit, (errors) => {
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
            </Modal>)
    );
};

export default ModelOpen;
