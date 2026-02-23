import { useIsFocused } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import {
    Box,
    Button,
    FormControl, Modal, Row,
    Text,
    VStack
} from 'native-base';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ToastAndroid } from 'react-native';
import { UploadComponent } from '..';
import apis from '../../apis';
import success from '../../assets/lottie/successfully-done.json';
import useLocationContext from '../../hooks/useLocation';
import CustomDropDown from '../DropDown';
import TextInput from '../TextInput';



const ModelOpen = ({ showModal, setShowModal }) => {
    const isFocused = useIsFocused();
    const location = useLocationContext();
    const { control, handleSubmit } = useForm();
    const [driverPhoto, setDriverPhoto] = useState('');
    const [SectorDirection, setSectorDirection] = useState([]);
    const [dutyType, setdutyType] = useState([]);
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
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


    const getOptionValues = async () => {

        const [, directionRes] = await apis.parkedSectorDirection();
        setSectorDirection(directionRes?.data?.list || []);
        const [, dutyRes] = await apis.dutyTypeoption();
        setdutyType(dutyRes?.data?.list || []);
    };

    useEffect(() => {
        getOptionValues();
    }, [isFocused]);
    const onSubmit = async (data) => {
        if (!driverPhoto) {
            ToastAndroid.show('Photo is required', ToastAndroid.SHORT);
            return;
        }
        if (!geoLat || !geoLon) {
            ToastAndroid.show('Location not fetched. Try again.', ToastAndroid.SHORT);
            return;
        }
        const fullData = {
            startImg: driverPhoto,
            direction: direction,
            geoLat: geoLat,
            geoLon: geoLon,
            sdesc: data.dutycomment,
            dutyType: data.DutyType,
        };
        console.log('Submitted: ===>>>', fullData);

        const jsonToFormData = (json: any) => {
            const formData = new FormData();

            Object.keys(json).forEach((key) => {
                const value = json[key];
                if ((key === 'startImg') && value) {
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
        const [res, response] = await apis.IncidentCurrentduty(dataa);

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
    };


    return (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
            <Modal.Content maxWidth="100%" width="90%">
                <Modal.CloseButton />
                <Modal.Header>
                    <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }} alignSelf={'center'}>Incident Report</Text>
                    <Text alignSelf={'center'} style={{ fontFamily: 'Poppins-SemiBold', fontSize: 14 }} color={'#C06A83'}>Current Duty Update Form</Text>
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
                            <FormControl isRequired>
                                <Controller
                                    name="DutyType"
                                    control={control}
                                    render={({ field: { onChange } }) => (
                                        <CustomDropDown
                                            maintitle="Duty Type"
                                            listItem={
                                                dutyType.length === 0
                                                    ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                    : dutyType
                                            }
                                            onSelect={(v) => {
                                                setdutyType(v?.id);
                                                onChange(v?.id);
                                            }}
                                        />
                                    )}
                                />
                            </FormControl>
                            <Row justifyContent="space-between" space={4}>
                                <Box flex={1} mr={2}>
                                    <UploadComponent
                                        tittle="Update Driver Photo"
                                        onUpload={(imageUri: string | null) => setDriverPhoto(imageUri || '')}
                                    />
                                </Box>
                            </Row>

                            <FormControl isRequired>
                                <Controller
                                    name="dutycomment"
                                    control={control}
                                    rules={{ required: true }}
                                    render={({ field: { value, onChange } }) => (
                                        <TextInput
                                            maintitle="Duty Start Comments"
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
