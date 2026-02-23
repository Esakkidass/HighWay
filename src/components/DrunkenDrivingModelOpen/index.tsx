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
import { Location } from '../../context/LocationContext';
import useLocationContext from '../../hooks/useLocation';
import CustomDropDown from '../DropDown';
import TextInput from '../TextInput';

const ModelOpen = ({ showModal, setShowModal }) => {
    const { control, handleSubmit, formState: { errors } } = useForm();
    const location = useLocationContext();
    const isFocused = useIsFocused();
    const [driverName, setDriverName] = useState('');
    const [dlNumber, setDlNumber] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [filedSobrietyTestOptions, setFiledSobrietyTestOptions] = useState([]);
    const [filedSobrietyResultOptions, setfiledSobrietyResultOptions] = useState([]);
    const [Action, setAction] = useState([]);
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [vehiclePhoto, setVehiclePhoto] = useState('');
    const [driverPhoto, setDriverPhoto] = useState('');
    const [vehicleTypeOptions, setVehicleTypeOptions] = useState([]);
    const [vehicleName, setVehicleName] = useState(null);
    const [SectorDirection, setSectorDirection] = useState([]);
    const [selectedVehicleType, setSelectedVehicleType] = useState('');
    const [VehicleColor, setVehicleColor] = useState([]);
    const [mapLocation, setMapLocation] = useState<Location | null>(null);
    const [vehicleTypeToBrand, setvehicleTypeToBrand] = useState([]);
    const [designation, setDesignation] = useState('');
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [selectedActionId, setSelectedActionId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    useEffect(() => {
        async function fetchLocation() {
            const loc = await location.fetchLocationDetails();
            console.log('Location Home:', loc);
            setGeoLat(loc?.location?.latitude || '');
            setGeoLon(loc?.location?.longitude || '');
        }
        fetchLocation();
    }, [location]);

    useEffect(() => {
        if (!showModal) { return; }
    }, [showModal]);

    const getOptionValues = async () => {
        const [, sobrieltyRes] = await apis.ddFiledSobrieltyTest();
        setFiledSobrietyTestOptions(sobrieltyRes?.data?.list || []);
        const [, testResult] = await apis.ddFiledSobrieltyTestResult();
        setfiledSobrietyResultOptions(testResult?.data?.list || []);
        const [, directionRes] = await apis.parkedSectorDirection();
        setSectorDirection(directionRes?.data?.list || []);
        const [, colorRes] = await apis.VehicleColors();
        setVehicleColor(colorRes?.data?.list || []);
        const [, actionRes] = await apis.actionTakenOptionDropdown();
        setAction(actionRes?.data?.list || []);
        const [, vehicleTypeRes] = await apis.vehicalTypeDropdown();
        setVehicleTypeOptions(vehicleTypeRes?.data?.list || []);
        setAction(actionRes?.data?.list || []);
        if (selectedVehicleType) {
            const [, brandRes] = await apis.vehicalTypeToBrand(selectedVehicleType);
            setvehicleTypeToBrand(brandRes?.data?.list || []);
        }
    };
    useEffect(() => {
        getOptionValues();
    }, [isFocused, selectedVehicleType]);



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

        const fullData = {
            geoLat: geoLat,
            geoLon: geoLon,
            direction: direction,
            vType: data.vehicleType,
            vName: data.vehicleBrand,
            vNumber: data.vehicleNumber,
            vColor: data.vehicleColor,
            echallandetails: data.echallendetails,
            driverName: data.driverName,
            dlNumber: data.dlNumber,
            driverNumber: data.contactNumber,
            vDestination: data.designation,
            sobrielty: data.filedSobrietyTest,
            sobrieltyresult: data.filedSobrietyTestResult,
            actionTaken: data.actionTaken,
            carImg: vehiclePhoto,
            driverImg: driverPhoto,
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
        const [res, response] = await apis.DrunkenDriveAdd(dataa);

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
                <Modal.Content maxWidth="100%" width="90%">
                    <Modal.CloseButton />
                    <Modal.Header>
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>Drunken Drive Add</Text>
                    </Modal.Header>

                    <Modal.Body>
                        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 110 }}>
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
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Direction"
                                                    listItem={
                                                        SectorDirection.length === 0
                                                            ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                            : SectorDirection
                                                    }
                                                    rules={{ required: true }}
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
                                                    onSelect={(v) => {
                                                        setSelectedVehicleType(v?.id);
                                                        onChange(v?.id);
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
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Vehicle Color"
                                                    listItem={
                                                        VehicleColor.length === 0
                                                            ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                            : VehicleColor
                                                    }
                                                    onSelect={(v) => onChange(v?.id)}
                                                    rules={{ required: true }}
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
                                            rules={{ required: true }}
                                            render={({ field: { value, onChange } }) => (
                                                <TextInput
                                                    maintitle="Driver Name"
                                                    label="Enter driver name"
                                                    value={value}
                                                    onChangeText={onChange}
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
                                                required: 'Vehicle number is required',
                                                maxLength: {
                                                    value: 30,
                                                    message: 'Maximum 30 characters allowed',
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


                                    <FormControl isRequired>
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
                                    </FormControl>
                                    <FormControl isRequired>
                                        <Controller
                                            name="designation"
                                            control={control}
                                            rules={{ required: true }}
                                            render={({ field: { value, onChange } }) => (
                                                <TextInput
                                                    maintitle="Vehicle Destination"
                                                    label="Enter designation"
                                                    value={value}
                                                    rules={{ required: true }}
                                                    onChangeText={onChange}
                                                    asterisk
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    <FormControl isRequired>
                                        <Controller
                                            name="filedSobrietyTest"
                                            control={control}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Filed Sobriety Test"
                                                    listItem={
                                                        filedSobrietyTestOptions.length === 0
                                                            ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                            : filedSobrietyTestOptions
                                                    }
                                                    rules={{ required: true }}
                                                    onSelect={item => onChange(item?.id)}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    <FormControl isRequired>
                                        <Controller
                                            name="filedSobrietyTestResult"
                                            control={control}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Filed Sobriety Test Result"
                                                    listItem={
                                                        filedSobrietyResultOptions.length === 0
                                                            ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                            : filedSobrietyResultOptions
                                                    }
                                                    rules={{ required: true }}
                                                    onSelect={item => onChange(item?.id)}
                                                />
                                            )}
                                        />
                                    </FormControl>

                                    <FormControl isRequired>
                                        <Controller
                                            name="actionTaken"
                                            control={control}
                                            rules={{ required: 'Action taken is required' }}
                                            render={({ field: { onChange } }) => (
                                                <CustomDropDown
                                                    maintitle="Action Taken"

                                                    listItem={
                                                        Action.length === 0
                                                            ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                            : Action
                                                    }
                                                    rules={{ required: true }}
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

                    <Modal.Footer>
                        {!isSubmitted && (
                            <Button.Group space={2} width="100%" justifyContent="flex-end">
                                <Button variant="outline" bg="primary.0" onPress={() => setShowModal(false)} flex={1} mr={2} borderRadius={'10'}>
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
            </Modal>
    );
};

export default ModelOpen;
