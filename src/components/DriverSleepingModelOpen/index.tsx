/* eslint-disable react-native/no-inline-styles */
import { useIsFocused } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import {
    Box,
    Button,
    FormControl, KeyboardAvoidingView,
    Modal,
    Row,
    ScrollView,
    Text,
    VStack
} from 'native-base';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Platform, ToastAndroid } from 'react-native';
import { LoadingOverlay, UploadComponent } from '..';
import apis from '../../apis';
import success from '../../assets/lottie/successfully-done.json';
import useLocationContext from '../../hooks/useLocation';
import CustomDropDown from '../DropDown';
import { TextInput } from 'react-native-paper';



const ModelOpen = ({ showModal, setShowModal }) => {
    const { control, handleSubmit } = useForm();
    const location = useLocationContext();
    const isFocused = useIsFocused();
    const [vehiclePhoto, setVehiclePhoto] = useState('');
    const [mapLocation, setMapLocation] = useState<Location | null>(null);
    const [designation, setDesignation] = useState('');
    const [SectorDirection, setSectorDirection] = useState([]);
    const [Action, setAction] = useState([]);
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedActionId, setSelectedActionId] = useState(null);

    useEffect(() => {
        async function fetchLocation() {
            const loc = await location.fetchLocationDetails();
            console.log('Location Home:', loc);
            setGeoLat(loc?.location?.latitude || '');
            setGeoLon(loc?.location?.longitude || '');
        }
        fetchLocation();
    }, [location]);


    const getOptionValues = async () => {
        const [, directionRes] = await apis.parkedSectorDirection();
        setSectorDirection(directionRes?.data?.list || []);
        const [, actionRes] = await apis.DriverSleepingAction();
        setAction(actionRes?.data?.list || []);
    };
    useEffect(() => {
        getOptionValues();
    }, [isFocused]);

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
            geoLat: geoLat,
            geoLon: geoLon,
            direction: data.sectorDirection,
            actionTaken: data.actionTaken,
            ccImg: vehiclePhoto,
            remarks: data.remarks,
        };
        console.log('Submitted: ===>>>', fullData);
        const jsonToFormData = (json: any) => {
            const formData = new FormData();

            Object.keys(json).forEach((key) => {
                const value = json[key];
                if ((key === 'ccImg') && value) {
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
        const [res, response] = await apis.driverSleepingAdd(dataa);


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
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>Driver Sleeping</Text>
                    </Modal.Header>

                    <Modal.Body>
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                            style={{ flex: 1 }}
                            keyboardVerticalOffset={100} // adjust as needed
                        >
                            <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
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
                                                        onSelect={(v) => {
                                                            onChange(v?.id);
                                                        }}
                                                        astrict
                                                    />
                                                )}
                                            />
                                        </FormControl>
                                        <Row justifyContent="space-between" space={4}>
                                            <Box flex={1} ml={2}>
                                                <UploadComponent
                                                    tittle="Upload Photo Of the Vehicle"
                                                    onUpload={(imageUri: string | null) => setVehiclePhoto(imageUri || '')}

                                                />
                                            </Box>
                                        </Row>
                                        <FormControl isRequired>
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
                                                            setSelectedActionId(v?.id); // ✅ This updates the state
                                                            onChange(v?.id);
                                                        }}
                                                    />
                                                )}
                                            />
                                        </FormControl>
                                        {selectedActionId === '4' && (
                                            <Controller
                                                name="remarks"
                                                control={control}
                                                rules={{ required: 'Remarks is required' }}
                                                render={({ field: { value, onChange }, fieldState: { error } }) => (
                                                    <>
                                                        {/* Label */}
                                                        <Text
                                                            style={{
                                                                fontSize: 12,
                                                                marginBottom: 6,
                                                                color: '#000',
                                                                fontFamily: 'Poppins-SemiBold',
                                                            }}
                                                        >
                                                            Remarks <Text style={{ color: 'red' }}>*</Text>
                                                        </Text>
                                                        <TextInput
                                                            mode="outlined"
                                                            placeholder="Enter the Comment"
                                                            value={value}
                                                            onChangeText={onChange}
                                                            multiline
                                                            numberOfLines={4}
                                                            style={{
                                                                height: 120,
                                                                fontFamily: 'Poppins-SemiBold',
                                                            }}
                                                            textAlignVertical="top"
                                                            cursorColor="#000"
                                                            textColor="#000"

                                                            error={!!error}
                                                        />

                                                        {/* Error message */}
                                                        {error && (
                                                            <Text
                                                                style={{
                                                                    fontSize: 10,
                                                                    color: 'red',
                                                                    marginTop: 4,
                                                                    fontFamily: 'Poppins-Regular',
                                                                }}
                                                            >
                                                                {error.message}
                                                            </Text>
                                                        )}
                                                    </>
                                                )}
                                            />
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
                        </KeyboardAvoidingView>
                    </Modal.Body>

                    <Modal.Footer>
                        {!isSubmitted && (
                            <Button.Group space={2} width="100%" justifyContent="flex-end">
                                <Button variant="outline" bg="#007bff" onPress={() => setShowModal(false)} flex={1} mr={2} borderRadius={'10'}>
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
                </Modal.Content>
            </Modal>
    );
};

export default ModelOpen;
