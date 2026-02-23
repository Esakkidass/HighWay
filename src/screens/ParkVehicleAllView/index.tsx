import React, { useEffect, useState } from 'react';
import { SafeAreaView, ToastAndroid } from 'react-native';
import {
    Box,
    Button,
    HStack,
    Icon,
    Image,
    ScrollView,
    Stack,
    Text,
    VStack,
} from 'native-base';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRoute } from '@react-navigation/native';

import parkedVehicleView from '../../apis/parkedVehiclesView';
import { Header, LoadingOverlay, ModelOPen, ParkVehicleModelView } from '../../components';

const Index = () => {
    const route = useRoute();
    const { id } = route.params;

    const [showModal, setShowModal] = useState(false);
     const [ParkshowModal, setParkShowModal] = useState(false);

    const [vehicle, setVehicle] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchVehicleById(id);
    }, [id]);

    const fetchVehicleById = async (vehicleId) => {
        setIsLoading(true);
        try {
            const [status, res] = await parkedVehicleView(vehicleId);
            if (status === 200 && res.success) {
                setVehicle(res.data.list);
            } else {
                setVehicle(null);
                ToastAndroid.show('No vehicle data found', ToastAndroid.SHORT);
            }
        } catch (error) {
            ToastAndroid.show(`${error}`, ToastAndroid.SHORT);
            setVehicle(null);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#EEEEEE' }}>
            <Header />

            {isLoading ? (
                <LoadingOverlay isLoading={isLoading} label="Fetching parked vehicle..." />
            ) : vehicle ? (
                <>
                    {/* Header Section */}
                    <Box
                        px={5}
                        py={4}
                        bg="#F5F9FB"
                        borderBottomWidth={1}
                        borderColor="gray.300"
                    >
                        <HStack alignSelf="center">
                            <Text
                                color="#c80048"
                                fontSize="18"
                                fontFamily="Poppins-SemiBold"
                                flexShrink={1}
                            >
                                Parked Vehicle
                            </Text>


                        </HStack>
                    </Box>

                    {/* Vehicle Details ScrollView */}
                    <ScrollView px={5} py={4}>
                        <Box
                            bg="white"
                            borderRadius="lg"
                            borderWidth={1}
                            borderColor="gray.300"
                            p={5}
                            shadow={2}
                            mb={6}
                        >
                            {/* Vehicle Info with image below name */}
                            <VStack space={4} mb={6}>
                                <Text
                                    fontSize="20"
                                    fontWeight="700"
                                    fontFamily="Poppins-SemiBold"
                                    flexShrink={1}
                                    textAlign="center"
                                >
                                    {vehicle.vName} ({vehicle.vType})
                                </Text>

                                <Image
                                    source={{ uri: vehicle.carImg }}
                                    alt="Vehicle"
                                    size="2xl"
                                    borderRadius={12}
                                    borderWidth={1}
                                    borderColor="gray.300"
                                    alignSelf="center"
                                />

                                <Text
                                    fontSize="16"
                                    color="gray.700"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                    textAlign="center"
                                >
                                    Registration No: <Text fontWeight="600">{vehicle.vNumber}</Text>
                                </Text>
                            </VStack>

                            {/* Color, Destination, Direction stacked */}
                            <VStack space={3} mb={6} px={1}>
                                <Text
                                    fontSize="16"
                                    color="gray.700"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                >
                                    Color:{' '}
                                    <Text fontWeight="600">{vehicle.vColor}</Text>{' '}
                                    <Box
                                        size={5}
                                        borderRadius="sm"
                                        bg={vehicle.vColor?.toLowerCase()}
                                        borderWidth={1}
                                        borderColor="gray.400"
                                        display="inline-block"
                                        ml={2}
                                    />
                                </Text>

                                <Text
                                    fontSize="17"
                                    color="gray.800"
                                    fontFamily="Poppins-Medium"
                                    flexShrink={1}
                                >
                                    Destination: <Text fontWeight="600">{vehicle.vDestination}</Text>
                                </Text>

                                <Text
                                    fontSize="17"
                                    color="gray.800"
                                    fontFamily="Poppins-Medium"
                                    flexShrink={1}
                                >
                                    Direction: <Text fontWeight="600">{vehicle.direction}</Text>
                                </Text>
                            </VStack>

                            {/* Driver Info stacked vertically */}
                            <VStack space={2} px={1} mb={6} alignItems="center">
                                <Image
                                    source={{ uri: vehicle.driverImg }}
                                    alt="Driver"
                                    size="xl"
                                    borderRadius="full"
                                    borderWidth={1}
                                    borderColor="gray.300"
                                    mb={2}
                                />
                                <Text
                                    fontWeight="700"
                                    fontSize="18"
                                    fontFamily="Poppins-SemiBold"
                                    flexShrink={1}
                                    textAlign="center"
                                >
                                    Driver: {vehicle.driverName}
                                </Text>
                                <Text
                                    color="gray.700"
                                    fontSize="15"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                    textAlign="center"
                                >
                                    DL No: <Text fontWeight="600">{vehicle.dlNumber}</Text>
                                </Text>
                                <Text
                                    color="gray.700"
                                    fontSize="15"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                    textAlign="center"
                                >
                                    Contact: <Text fontWeight="600">{vehicle.driverNumber}</Text>
                                </Text>
                            </VStack>

                            {/* Additional Info */}
                            <VStack space={3} px={1}>
                                <Text
                                    fontSize="16"
                                    color="gray.700"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                >
                                    Action Taken:{' '}
                                    <Text fontWeight="600" color="black">
                                        {vehicle.actionTaken || 'N/A'}
                                    </Text>
                                </Text>
                                <Text
                                    fontSize="16"
                                    color="gray.700"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                >
                                    E-Challan:{' '}
                                    <Text fontWeight="600" color="black">
                                        {vehicle.echallandetails || 'N/A'}
                                    </Text>
                                </Text>
                                <Text
                                    fontSize="16"
                                    color="gray.700"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                >
                                    Date:{' '}
                                    <Text fontWeight="600" color="black">
                                        {vehicle.indate}
                                    </Text>
                                </Text>
                                <Text
                                    fontSize="16"
                                    color="gray.700"
                                    fontFamily="Poppins-Regular"
                                    flexShrink={1}
                                >
                                    Location:{' '}
                                    <Text fontWeight="600" color="black">
                                        {vehicle.geoLat}, {vehicle.geoLon}
                                    </Text>
                                </Text>
                            </VStack>
                        </Box>
                    </ScrollView>

                    {/* Report Modal */}
                    <ModelOPen showModal={showModal} setShowModal={setShowModal} />
                    <ParkVehicleModelView ParkshowModal={ParkshowModal} setParkShowModal={setParkShowModal} />


                </>
            ) : (
                <Box flex={1} justifyContent="center" alignItems="center">
                    <Text
                        fontSize="18"
                        color="gray.600"
                        fontFamily="Poppins-Regular"
                        flexShrink={1}
                    >
                        No vehicle data available.
                    </Text>
                </Box>
            )}
        </SafeAreaView>
    );
};

export default Index;
