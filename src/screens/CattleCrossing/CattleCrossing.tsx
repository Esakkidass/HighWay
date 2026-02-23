import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Box,
  Button, HStack,
  Icon,
  Image,
  Pressable,
  Row,
  ScrollView,
  Text, VStack
} from 'native-base';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView, ToastAndroid } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import cattleCrossView from '../../apis/cattleCrossingView';
import farm from '../../assets/image/farm.png';
import fefef from '../../assets/image/nofound.jpg';
import { CattleCrossingModelOpen, Header, LoadingOverlay } from '../../components';
const Index = () => {
  const [showModal, setShowModal] = useState(false);
  const [CattleshowModal, setCattleshowModal] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('userData');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUserData(parsedUser);
        } else {
          console.log('>>> No user data found in AsyncStorage');
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };

    fetchUserData();
  }, []);

  const fetchVehicles = useCallback(async () => {
    setIsLoading(true);
    try {
      const [status, res] = await cattleCrossView();
      console.log('>>>>>>>>>>>>> Cat', res)
      if (status === 200 && res?.success) {
        setVehicles(res?.data?.list || []);
      }
    } catch (err) {
      ToastAndroid.show(err?.message || 'Failed to fetch vehicles', ToastAndroid.SHORT);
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

      {isLoading ? <LoadingOverlay isLoading={isLoading} label="Fetching cattle crossing..." />
        :
        <>
          <Box px={2} py={2} bg={'#F5F9FB'} >
            <HStack justifyContent="space-between" alignItems="center">
              <Text color="#c80048" style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16 }}>
                Cattle Crossing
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
                  No Cattle Crosing Data Found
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
                  <Box key={vehicle.id} bg="white" p={4} borderRadius="lg" shadow={2} mx={4} mb={4}>
                    <HStack justifyContent="space-between" alignItems="center" mb={3} />

                    <VStack>

                      <Pressable
                        onPress={() => {
                          // setSelectedVehicleId(vehicle.id);
                          setCattleshowModal(true);
                        }}
                      >
                        <HStack justifyContent="flex-end" w="100%" />
                      </Pressable>
                      <HStack justifyContent="space-between" mt={2}>

                        <HStack width="100%" alignItems="center">
                          <Text flex={1} textAlign="left" style={{ fontFamily: 'Poppins-SemiBold' }} color={'red.600'}>
                            {userData?.jurisdictionFrom?.trim()}
                          </Text>

                          <Text flex={1} textAlign="center" style={{ fontFamily: 'Poppins-SemiBold' }}>
                            To
                          </Text>

                          <Text flex={1} textAlign="right" style={{ fontFamily: 'Poppins-SemiBold' }} color={'green.600'}>
                            {userData?.jurisdictionTo}
                          </Text>
                        </HStack>

                      </HStack>
                      <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                        {'\''.repeat(500)}
                      </Text>

                      <HStack justifyContent="space-between">
                        <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Crossing Provision:</Text>
                        <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.crossingProvision}</Text>
                      </HStack>
                      <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                        {'\''.repeat(500)}
                      </Text>
                      <HStack justifyContent="space-between">
                        <Text style={{ fontFamily: 'Poppins-SemiBold' }}>Action Taken:</Text>
                        <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.crossingAction}</Text>
                      </HStack>
                      <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                        {'\''.repeat(500)}
                      </Text>
                      <Text style={{ fontFamily: 'Poppins-SemiBold', marginBottom: 10 }}>Remarks:</Text>
                      <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle?.remarks || 'N/A'}</Text>
                      <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                        {'\''.repeat(500)}
                      </Text>

                      <HStack justifyContent="space-between">
                        <Text fontSize="12" style={{ fontFamily: 'Poppins-SemiBold' }}>
                          Added On
                        </Text>

                        <Icon as={Ionicons} name="calendar" size="sm" ml={16} />
                        <Text style={{ fontFamily: 'Poppins-SemiBold' }}>{vehicle.indate}</Text>
                      </HStack>
                      <Text numberOfLines={1} ellipsizeMode="clip" color="gray.200">
                        {'\''.repeat(500)}
                      </Text>

                    </VStack>


                    <Row >
                      <Image source={{ uri: vehicle.ccImg }} alt="Driver" size="sm" borderRadius={4} />
                      <Image
                        source={farm}
                        alt="car"
                        size="8"
                        alignSelf="flex-end"
                        ml={12}
                      />
                    </Row>
                    <Text fontSize="xs" mt={1} style={{ fontFamily: 'Poppins-SemiBold' }}>Driver</Text>

                  </Box>
                ))}
              </>
            )}
            <Box h={10} />
          </ScrollView>

          <CattleCrossingModelOpen showModal={showModal} setShowModal={setShowModal} />

        </>}
    </SafeAreaView>
  );
};

export default Index;


