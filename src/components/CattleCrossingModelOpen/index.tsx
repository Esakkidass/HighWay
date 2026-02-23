/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
    Modal, Button, Text, FormControl, Box, VStack, Row,
} from 'native-base';
import CustomDropDown from '../DropDown';
import { ToastAndroid } from 'react-native';
import LottieView from 'lottie-react-native';
import success from '../../assets/lottie/successfully-done.json';
import { LoadingOverlay, UploadComponent } from '..';
import { Controller, useForm } from 'react-hook-form';
import { useIsFocused } from '@react-navigation/native';
import apis from '../../apis';
import useLocationContext from '../../hooks/useLocation';
import { TextInput } from 'react-native-paper';


const ModelOpen = ({ showModal, setShowModal }: any) => {
    const { control, handleSubmit } = useForm();
    const location = useLocationContext();
    useEffect(() => {
        async function fetchLocation() {
            const loc = await location.fetchLocationDetails();
            console.log('Location cattle:', loc);
            setGeoLat(loc?.location?.latitude || '');
            setGeoLon(loc?.location?.longitude || '');
        }
        fetchLocation();
    }, [location]);
    const isFocused = useIsFocused();
    const [driverPhoto, setDriverPhoto] = useState('');
    const [error, setError] = useState('');
    const [SectorDirection, setSectorDirection] = useState([]);
    const [actionTaken, setactionTaken] = useState([]);
    const [crossingProvision, setcrossingProvision] = useState([]);
    const [geoLat, setGeoLat] = useState(null);
    const [geoLon, setGeoLon] = useState(null);
    const [direction, setDirection] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedActionId, setSelectedActionId] = useState(null);



    const getOptionValues = async () => {
        const [, directionRes] = await apis.parkedSectorDirection();
        setSectorDirection(directionRes?.data?.list || []);
        const [, actionRes] = await apis.cattleCrossingAction();
        setactionTaken(actionRes?.data?.list || []);
        const [, cattleRes] = await apis.CattleCrossingYesNo();
        setcrossingProvision(cattleRes?.data?.list || []);
    };
    useEffect(() => {
        getOptionValues();
    }, [isFocused]);



    const onSubmit = async (data) => {
        if (!driverPhoto) {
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
            crossingAction: data.actionTaken,
            crossingProvision: data.crossingProvision,
            ccImg: driverPhoto,
            remarks:data.remarks,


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
        const [res, response] = await apis.cattleCrossing(dataa);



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
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>Pedestrian / Cattle crossing</Text>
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
                                <Row justifyContent="space-between" space={4}>
                                    <Box flex={1} mr={2}>
                                        <UploadComponent
                                            tittle="Upload Photo Of Pedestrian /Cattle"
                                            onUpload={(imageUri: string | null) => setDriverPhoto(imageUri || '')}
                                        />
                                    </Box>
                                </Row>

                                <FormControl isRequired>
                                    <Controller
                                        name="crossingProvision"
                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Is there Pedestrian Crossing Provision"

                                                listItem={
                                                    crossingProvision.length === 0
                                                        ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                        : crossingProvision
                                                }
                                                onSelect={(v) => onChange(v?.id)}
                                                numberOfLines={1}
                                                ellipsizeMode="tail"
                                            />
                                        )}
                                    />
                                </FormControl>


                                <FormControl isRequired>
                                    <Controller
                                        name="actionTaken"
                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field: { onChange } }) => (
                                            <CustomDropDown
                                                maintitle="Action Taken"
                                                listItem={
                                                    actionTaken.length === 0
                                                        ? [{ id: 'No Data Found', name: 'No Data Found' }]
                                                        : actionTaken
                                                }
                                               onSelect={(v) => {
          setSelectedActionId(v?.id);
          onChange(v?.id);
        }}
                                            />
                                        )}
                                    />
                                </FormControl>
{selectedActionId === '6' && (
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

        {/* TextArea */}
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

        {/* Error Message */}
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
