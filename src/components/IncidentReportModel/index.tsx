import React, { useEffect, useState } from 'react';
import {
    Modal, Button, Text, FormControl, Box, VStack, Center,
    HStack,
} from 'native-base';
import TextInput from '../TextInput';
import Geolocation from '@react-native-community/geolocation';
import { ToastAndroid } from 'react-native';
import apis from '../../apis';
import { useIsFocused } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { LoadingOverlay, UploadComponent } from '..';
import LottieView from 'lottie-react-native';
import success from '../../assets/lottie/successfully-done.json';
import useLocationContext from '../../hooks/useLocation';

const ModelOpen = ({ showIncidentModal, setshowIncidentModal, dutyId }: any) => {
    const location = useLocationContext();
    const isFocused = useIsFocused();
    const [driverPhoto, setDriverPhoto] = useState('');
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [oddutyType, setoddutyType] = useState([]);
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { control, setValue, handleSubmit, reset } = useForm({
        defaultValues: {
            comment: '',
            DutyType: '',
            vehicleBrand: '',
            sectorDirection: '',
            designation: '',
            endImg: '',
        },
    });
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
        const [, dutyRes] = await apis.OdDutyTypeOption();
        setoddutyType(dutyRes?.data?.list || []);

    };

    useEffect(() => {
        getOptionValues();
    }, [isFocused]);



    const onSubmit = async (data) => {
        setError('');
        setIsLoading(true);
        if (!geoLat || !geoLon) {
            setIsLoading(false);
            setError('Location not fetched. Try again.');
            ToastAndroid.show('Location not fetched. Try again.', ToastAndroid.SHORT);
            return;
        }

        const fullData = {
            edesc: data.comment,
            odId: dutyId,
            geoLat: geoLat,
            geoLon: geoLon,
            endImg: driverPhoto,
        };
        console.log('Submitted: ===>>>', fullData);

        const jsonToFormData = (json: any) => {
            const formData = new FormData();
            Object.keys(json).forEach((key) => {
                const value = json[key];
                if (key === 'endImg' && value) {
                    formData.append(key, {
                        uri: value,
                        type: 'image/jpeg',
                        name: 'endImg.jpg',
                    });
                } else if (value !== undefined && value !== null) {
                    formData.append(key, String(value));
                }
            });
            return formData;
        };


        const dataa = jsonToFormData(fullData);
        const [res, response] = await apis.IncidentDutyEndAdd(dataa);
        try {
            if (res === 200) {
                ToastAndroid.show('Vehicle Submitted Successfully', ToastAndroid.SHORT);
                setIsSubmitted(true);
                setTimeout(() => {
                    setIsSubmitted(false);
                    setshowIncidentModal(false);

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
            <Modal isOpen={showIncidentModal} onClose={() => setshowIncidentModal(false)}>
                <Modal.Content width="90%">
                    <Modal.CloseButton />
                    <Modal.Header>
                        <Text fontSize="16" fontWeight="bold">Incident Report</Text>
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
                            <>


                                <VStack bg="purple.50" p={3} rounded="md" space={2}>
                                    <Center>
                                        <Box flex={1} mr={2}>
                                            <UploadComponent
                                                tittle="End Photo"
                                                onUpload={(imageUri: string | null) => setDriverPhoto(imageUri || '')}
                                            />
                                        </Box>
                                    </Center>
                                    <FormControl isRequired>
                                        <Controller
                                            name="comment"
                                            control={control}
                                            rules={{ required: true }}
                                            render={({ field: { value, onChange } }) => (
                                                <TextInput
                                                    maintitle="Duty End Comment"
                                                    label="Enter the Comment"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    asterisk
                                                    multilineInput={true}
                                                />
                                            )}
                                        />
                                    </FormControl>

                                </VStack>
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
                            </>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        {!isSubmitted && (
                            <Button.Group space={2} width="100%" justifyContent="flex-end">
                                <Button variant="outline" bg="primary.0" onPress={() => setshowIncidentModal(false)} flex={1} mr={2} borderRadius={'10'}>
                                    <Text style={{ fontFamily: 'Poppins-SemiBold', color: 'white' }}>Cancel</Text>
                                </Button>
                                <Button colorScheme="primary" bg="primary.0" onPress={handleSubmit(onSubmit)} flex={1} ml={2} borderRadius={'10'}>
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
