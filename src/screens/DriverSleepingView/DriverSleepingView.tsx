import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Text, VStack, HStack, Button, Image, Icon, ScrollView,
  Row,
} from 'native-base';
import { SafeAreaView, ToastAndroid } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DriverSleepingModelOpen, Header, LoadingOverlay } from '../../components';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import sleepDriveView from '../../apis/driverSleepingView';
import carss from '../../assets/image/car.png';
import fefef from '../../assets/image/nofound.jpg';
import { useFocusEffect } from '@react-navigation/native';



const Index = () => {
  const [showModal, setShowModal] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchVehicles = useCallback(async () => {
    setIsLoading(true);
    try {
      const [status, res] = await sleepDriveView();
      if (status === 200 && res?.success) {
        setVehicles(res?.data?.list || []);
      }
    } catch (err) {
      ToastAndroid.show(`${err?.message || 'Error fetching vehicles'}`, ToastAndroid.SHORT);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchVehicles();
    }, [fetchVehicles])
  );
  useEffect(() => {
    if (!showModal) {
      fetchVehicles();
    }
  }, [showModal, fetchVehicles]);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#EEEEEE' }}>
      <Header />

      {isLoading ? <LoadingOverlay isLoading={isLoading} label="Fetching Driver Sleeping..." />
        :
        <>
          <Box px={2} py={2} bg={'#F5F9FB'} >
            <HStack justifyContent="space-between" alignItems="center">

              <Text color="#c80048" style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>
                Driver Sleeping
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
                  No Driver Sleeping Data Found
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

                      <Icon as={MaterialCommunityIcons} name="swap-horizontal" size="md" color="black" />

                      <Text fontSize="sm" style={{ fontFamily: 'Poppins-SemiBold' }} isTruncated textAlign="right">
                        {vehicles[0].direction?.split('-')[1]?.trim() || ''}
                      </Text>
                    </HStack>
                  </Box>
                )}

                {vehicles.map((vehicle, index) => (
                  <>
                    <Box key={vehicle.id} bg="white" p={4} borderRadius="lg" shadow={2} mx={4} mb={4}>


                      <HStack justifyContent="space-between" alignItems="center" mb={3}>
                        <HStack alignItems="center" space={2} />
                      </HStack>
                      <VStack>
                        <HStack justifyContent="space-between" mt={2} alignItems="flex-start">
                          <Text style={{ fontFamily: 'Poppins-SemiBold', flexShrink: 0, marginRight: 4 }}>
                            Action Taken:
                          </Text>
                          <Text
                            style={{
                              fontFamily: 'Poppins-SemiBold',
                              flexShrink: 1,
                              flex: 1,
                              flexWrap: 'wrap',
                            }}
                          >
                            {vehicle.actionTaken || 'Pending'}
                          </Text>
                        </HStack>

                        <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                          {'\''.repeat(500)}
                        </Text>

                                                <Text style={{ fontFamily: 'Poppins-SemiBold', marginBottom: 10 }}>Remarks:</Text>
                                                <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle?.remarks || 'N/A'}</Text>
                                                   <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                          {'\''.repeat(500)}
                        </Text>


                      </VStack>

                      <HStack justifyContent="space-around" alignItems="center">
                        <VStack alignItems="center">
                          <Image source={{ uri: vehicle.ccImg }} alt="Car" size="sm" borderRadius={4} />
                          <Text fontSize="xs" mt={1} style={{ fontFamily: 'Poppins-SemiBold' }}>Vehicle</Text>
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
              </>)}
            <Box h={10} />
          </ScrollView>

          <DriverSleepingModelOpen showModal={showModal} setShowModal={setShowModal} />
        </>}
    </SafeAreaView>
  );
};

export default Index;
