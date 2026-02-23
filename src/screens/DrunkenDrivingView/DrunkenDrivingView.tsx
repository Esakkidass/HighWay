import React, { useState, useEffect, useCallback } from 'react';
import {
    Box, Text, VStack, HStack, Button, Image, Icon, ScrollView,
    Row,
    Pressable,
} from 'native-base';
import { SafeAreaView, ToastAndroid } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { DrunkenDrivenViewModel, Header, LoadingOverlay, ModelOPen } from '../../components';
import parkedVehicleView from '../../apis/parkedVehiclesView';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import drunkenDriveView from '../../apis/DrunkenDriveView';
import DrunkenDrivingModelOpen from '../../components/DrunkenDrivingModelOpen';
import carss from '../../assets/image/car.png';
import { useFocusEffect } from '@react-navigation/native';
import OverSpeedshowCatcherModal from '../../components/OverSpeedCatcherViewModel';
// import No from '../../assets/image/notfound.png';
import fefef from '../../assets/image/nofound.jpg';

const Index = () => {
    const [showModal, setShowModal] = useState(false);
    const [DrunkenshowModal, setDrunkenshowModal] = useState(false);
    const [vehicles, setVehicles] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedVehicleId, setSelectedVehicleId] = useState(null);

const fetchVehicles = useCallback(async () => {
  setIsLoading(true);
  try {
    const [status, res] = await drunkenDriveView();
    if (status === 200 && res?.success) {
      setVehicles(res?.data?.list || []);
    }
  } catch (err) {
    ToastAndroid.show(err?.message || 'Error fetching vehicles', ToastAndroid.SHORT);
  } finally {
    setIsLoading(false);
  }
}, []);

useEffect(() => {
  if (!showModal) {
    fetchVehicles();
  }
}, [showModal]);


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#EEEEEE' }}>
            <Header />

            {/* Report Button */}

            {isLoading ? <LoadingOverlay isLoading={isLoading} label="Fetching Data..." />
                :
                <>
                    <Box px={2} py={2} bg={'#F5F9FB'} >
                        <HStack justifyContent="space-between" alignItems="center">

                            <Text color="#c80048" style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>
                                Drunken Drive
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
                                        Report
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
                              No Drunken-Driving Data Found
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
                                {/* <Box  borderRadius="md" p={1} mb={4} mt={2} marginX={4}bg={'#F5F9FB'}> */}

                                <Box key={vehicle.id} bg="white" p={4} borderRadius="lg" shadow={2} mx={4} mb={4}>


                                    <HStack justifyContent="space-between" alignItems="center" mb={3}>
                                        <HStack alignItems="center" space={2}>
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>
                                                Vehicle Color: {vehicle.vColor}
                                            </Text>
                                             <Icon
                                                                                                   as={Ionicons}
                                                                                                   name="car"
                                                                                                   size="lg"
                                                                                               />
                                        </HStack>
                                        <HStack alignItems="center" space={2}>

                                            <Pressable
                                                onPress={() => {
                                                    setSelectedVehicleId(vehicle.id); // set the selected vehicle id
                                                    setDrunkenshowModal(true);           // open the modal
                                                }}
                                            >
                                                <Icon as={MaterialIcons} name="visibility" size="lg" color="black" />
                                            </Pressable>


                                        </HStack>
                                    </HStack>
                                    {/* Vehicle No, Driver Name, DL No, Destination */}
                                    <VStack>
                                        <HStack justifyContent="space-between">
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Vehicle No:</Text>
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.vNumber}</Text>
                                        </HStack>
                                        <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                            {'\''.repeat(500)}
                                        </Text>

                                        <HStack justifyContent="space-between">
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Driver Name:</Text>
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.driverName}</Text>
                                        </HStack>
                                        <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                            {'\''.repeat(500)}
                                        </Text>


                                        <HStack justifyContent="space-between">
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>DL No:</Text>
                                            <Text>{vehicle.dlNumber}</Text>
                                        </HStack>
                                        <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                                            {'\''.repeat(500)}
                                        </Text>


                                        <HStack justifyContent="space-between">
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Destination:</Text>
                                            <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.vDestination}</Text>
                                        </HStack>
                                    </VStack>

                                    {/* Images and Timestamp */}
                                    <HStack justifyContent="space-around" alignItems="center">
                                        <VStack alignItems="center">
                                            <Image source={{ uri: vehicle.carImg }} alt="Car" size="sm" borderRadius={4} />
                                            <Text fontSize="xs" mt={1} style={{ fontFamily: 'Poppins-SemiBold' }}>Vehicle</Text>
                                        </VStack>
                                        <VStack alignItems="center">
                                            <Image source={{ uri: vehicle.driverImg }} alt="Driver" size="sm" borderRadius={4} />
                                            <Text fontSize="xs" mt={1} style={{ fontFamily: 'Poppins-SemiBold' }}>Driver</Text>
                                        </VStack>
                                        <HStack alignItems="center">
                                            <Icon as={Ionicons} name="calendar" size="sm" />
                                            <Text fontSize="10" ml={1} style={{ fontFamily: 'Poppins-SemiBold' }}>
                                                {vehicle.indate}
                                            </Text>
                                        </HStack>
                                    </HStack>
                                </Box>
                            </>
                        ))}
                        </> )}
                        <Box h={10} />
                    </ScrollView>

                    <DrunkenDrivingModelOpen showModal={showModal} setShowModal={setShowModal} />
                    <DrunkenDrivenViewModel
                        DrunkenshowModal={DrunkenshowModal}
                        setDrunkenshowModal={setDrunkenshowModal}
                        id={selectedVehicleId}
                    />


                    {/*
              <ParkVehicleModelView
  ParkshowModal={ParkshowModal}
  setParkShowModal={setParkShowModal}
  id={selectedVehicleId}
/> */}
                </>}
        </SafeAreaView>
    );
};

export default Index;
