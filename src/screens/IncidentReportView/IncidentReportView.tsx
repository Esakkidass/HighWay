import {
    Box,
    Button, Divider,
    HStack,
    Icon,
    Image,
    Row,
    ScrollView,
    Text, VStack,
} from 'native-base';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView, ToastAndroid } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import incidentReportStarView from '../../apis/incidentReportStarView';
import { Header, IncidentReportCurrentDuty, IncidentReportModel, LoadingOverlay } from '../../components';
import { useFocusEffect } from '@react-navigation/native';
import fefef from '../../assets/image/nofound.jpg';
const Index = () => {
    const [showModal, setShowModal] = useState(false);
    const [showIncidentModal, setshowIncidentModal] = useState(false);
    const [vehicles, setVehicles] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedDutyId, setSelectedDutyId] = useState(null);

    const fetchVehicles = async () => {
        setIsLoading(true);
        try {
            const [status, res] = await incidentReportStarView();
            if (status === 200 && res.success) {
                setVehicles(res.data.list);
            }
        } catch (error) {
            ToastAndroid.show(`${error}`, ToastAndroid.SHORT);
        } finally {
            setIsLoading(false);
        }
    };
    useFocusEffect(
        useCallback(() => {
            fetchVehicles();
        }, [])
    );

    useEffect(() => {
        if (!showIncidentModal) {
            fetchVehicles();
        }
    }, [showIncidentModal, showModal]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#EEEEEE' }}>
            <Header />
            {isLoading ? <LoadingOverlay isLoading={isLoading} label="Fetching Data..." />
                :
                <>
                    <Box px={2} py={2} bg={'#F5F9FB'} >
                        <HStack justifyContent="space-between" alignItems="center">

                            <Text color="#c80048" style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>
                                Incident Report
                            </Text>
                            <Button
                                bg="#ffc107"
                                _text={{ color: '#fff', fontWeight: 'bold' }}
                                onPress={() => setShowModal(true)}
                                px={4}
                                py={2}
                            >
                                <Row alignItems="center" space={1}>
                                    <Icon
                                        as={MaterialIcons}
                                        name="add-circle"
                                        size="lg"
                                        color="white"
                                    />
                                    <Text
                                        color="black"
                                        textAlign="center"
                                        style={{ fontFamily: 'Poppins-SemiBold' }}
                                    >
                                        Add Duty
                                    </Text>
                                </Row>

                            </Button>
                        </HStack>
                    </Box>
                    <ScrollView>
                        {vehicles.length === 0 ? (
                            <VStack alignItems="center" justifyContent="center" mt={10}>
                                <Image
                                    source={fefef}
                                    alt="No data found"
                                    resizeMode="contain"
                                    style={{ width: 200, height: 200 }}
                                />
                                <Text mt={4} color="coolGray.600" fontFamily="Poppins-SemiBold">
                                    No Incident Report Data Found
                                </Text>
                            </VStack>
                        ) : (
                            <>
                                {vehicles[0] && (
                                    <Box borderRadius="md" py={2} mt={0} marginX={3}>
                                        <HStack justifyContent="space-between" alignItems="center" px={3}>
                                            <Text fontSize="sm" style={{ fontFamily: 'Poppins-SemiBold' }} isTruncated>
                                                {vehicles[0].direction?.split('-')[0]?.trim() || ''}
                                            </Text>

                                            <Icon as={Ionicons} name="swap-horizontal" size="md" color="black" />

                                            <Text fontSize="sm" style={{ fontFamily: 'Poppins-SemiBold' }} isTruncated textAlign="right">
                                                {vehicles[0].direction?.split('-')[1]?.trim() || ''}
                                            </Text>
                                        </HStack>
                                    </Box>
                                )}

                                {vehicles.map((vehicle, index) => (
                                    <>
                                        <Box key={vehicle.id} bg="white" p={4} borderRadius="lg" shadow={2} mx={4} mb={4}>
                                            <Box width="100%" alignItems="flex-end" px={2} />
                                            <VStack>


                                                <HStack justifyContent="space-between">
                                                    <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Duty Type:</Text>
                                                    <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.dutyType || 'N/A'}</Text>
                                                </HStack>
                                                <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                                    {'\''.repeat(500)}
                                                </Text>
                                                <VStack justifyContent="space-between">
                                                    <Text style={{ fontFamily: 'Poppins-SemiBold', marginBottom: 10 }}>Comment:</Text>
                                                    <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.startDescription || 'N/A'}</Text>
                                                </VStack>
                                                <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                                    {'\''.repeat(500)}
                                                </Text>

                                                {/* <HStack justifyContent="space-between">
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Commentfff:</Text>
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.geoLon || 'N/A'}</Text>
                                        </HStack>
                                        <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                            {'\''.repeat(500)}
                                        </Text> */}

                                            </VStack>
                                            <HStack justifyContent="space-around" alignItems="center">
                                                <VStack alignItems="center">
                                                    <Image source={{ uri: vehicle.startImg }} alt="Car" size="sm" borderRadius={4} />
                                                    <Text fontSize="xs" mt={1} style={{ fontFamily: 'Poppins-SemiBold' }}>Start Image</Text>
                                                </VStack>
                                                <HStack alignItems="center">
                                                    <Icon as={Ionicons} name="calendar" size="sm" />
                                                    <Text fontSize="10" ml={1} style={{ fontFamily: 'Poppins-SemiBold' }}>
                                                        {vehicle.indate}
                                                    </Text>
                                                </HStack>
                                            </HStack>
                                            <Divider thickness={4} color={'#fff'} />
                                            <HStack justifyContent="flex-start" alignItems="center" mt={3} space={1}>
                                                <Text fontSize="sm" style={{ fontFamily: 'Poppins-SemiBold' }}>
                                                    End Duty View
                                                </Text>
                                                <Button
                                                    width="35%"
                                                    _text={{ fontFamily: 'Poppins-SemiBold', fontSize: 14 }}
                                                    alignSelf={'flex-end'}
                                                    justifyItems={'flex-end'}
                                                    ml={'20'}
                                                    borderWidth={0.5}

                                                    bg={vehicle.endImg ? 'gray.300' : 'yellow.400'}
                                                    borderColor={'gray.600'}
                                                    isDisabled={!!vehicle.endImg}
                                                    onPress={() => {
                                                        if (!vehicle.endImg) {
                                                            setSelectedDutyId(vehicle.id);
                                                            setshowIncidentModal(true);
                                                        }
                                                    }}
                                                >
                                                    <Text
                                                        color={vehicle.endImg ? 'gray.600' : 'black'}
                                                        textAlign="center"
                                                        style={{ fontFamily: 'Poppins-SemiBold' }}
                                                    >
                                                        {vehicle.endImg ? 'Duty Ended' : 'Duty End'}
                                                    </Text>
                                                </Button>
                                            </HStack>

                                            <VStack>
                                                <Image source={{ uri: vehicle.endImg }} alt="Car" size="sm" borderRadius={4} ml={5} />
                                                <Text fontSize="xs" mt={1} style={{ fontFamily: 'Poppins-SemiBold' }}>End Image</Text>
                                            </VStack>
                                            <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                                {'\''.repeat(500)}
                                            </Text>
                                            <VStack justifyContent="space-between">
                                                <Text style={{ fontFamily: 'Poppins-SemiBold', marginBottom: 10 }}>Comment:</Text>
                                                <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle?.endDescription || 'N/A'}</Text>
                                            </VStack>
                                        </Box>

                                    </>
                                ))}
                            </>
                        )}

                        <Box h={10} />
                    </ScrollView>

                    <IncidentReportModel showIncidentModal={showIncidentModal} setshowIncidentModal={setshowIncidentModal} dutyId={selectedDutyId} />
                    <IncidentReportCurrentDuty showModal={showModal} setShowModal={setShowModal} />

                </>}
        </SafeAreaView>
    );
};

export default Index;
