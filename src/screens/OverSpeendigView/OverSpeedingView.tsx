import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Text,
  VStack,
  HStack,
  Button,
  ScrollView,
  Icon,
  Image,
  Circle,
  Row,
} from 'native-base';
import { SafeAreaView, ToastAndroid, Pressable } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Header from '../../components/Header';
import LoadingOverlay from '../../components/LoadingOverlay';
import OverSpeedModelOpen from '../../components/OverSpeedModelOpen';
import OverSpeedingCatcherModelOpen from '../../components/OverSpeedingCatcherModelOpen';

import overSpeedView from '../../apis/OverSpeedingView';
import carss from '../../assets/image/car.png';
import { OverSpeedCatcherViewModel } from '../../components';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';
import fefef from '../../assets/image/nofound.jpg';
import useLocationContext from '../../hooks/useLocation';

const Index = () => {
  const location = useLocationContext();
  const [userData, setUserData] = useState<any>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showCatcherModal, setShowCatcherModal] = useState(false);
  const [OverSpeedshowCatcherModal, setOverSpeedshowCatcherModal] = useState(false);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSosId, setSelectedSosId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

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

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        setIsLoading(true);
        try {
          const [status, res] = await overSpeedView();
          if (status === 200 && res.success) {
            setVehicles(res.data.list);
          }
        } catch (err) {
          ToastAndroid.show(`${err}`, ToastAndroid.SHORT);
        } finally {
          setIsLoading(false);
        }
      };

      fetchData();
    }, [])
  );
  useEffect(() => {
    async function fetchLocation() {
      const loc = await location.fetchLocationDetails();
      console.log('Location Over Speed view:', loc);
    }
    fetchLocation();
  }, [location]);

  useEffect(() => {
    const fetchData = async () => {
      if (!showCatcherModal && !showReportModal) {
        setIsLoading(true);
        try {
          const [status, res] = await overSpeedView();
          if (status === 200 && res.success) {
            setVehicles(res.data.list);
          }
        } catch (err) {
          ToastAndroid.show(`${err}`, ToastAndroid.SHORT);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchData();
  }, [showCatcherModal, showReportModal]);


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#EEEEEE' }}>
      <Header />

      {isLoading ? (
        <LoadingOverlay isLoading label="Fetching over‑speed reports..." />
      ) : (
        <>
          {/* Title + Add Report */}
          <Box px={4} py={3} bg="#F5F9FB">
            <HStack justifyContent="space-between" alignItems="center">
              <Text
                color="#c80048"
                fontSize={16}
                style={{ fontFamily: 'Poppins-SemiBold' }}
              >
                Over Speeding
              </Text>
              <Button
                bg="#ffc107"
                px={4}
                py={2}
                onPress={() => setShowReportModal(true)}
                _text={{
                  fontWeight: 'bold',
                  color: 'white',
                  fontFamily: 'Poppins-SemiBold',
                }}
              >
                <Row alignItems="center" space={1}>
                  <Icon
                    as={MaterialIcons}
                    name="add-circle"
                    size="lg"
                    color="white"
                  />
                  <Text color="black" fontFamily="Poppins-SemiBold">
                    Add Report
                  </Text>
                </Row>
              </Button>
            </HStack>
          </Box>

          <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 90 }} >
            {vehicles.length === 0 ? (
              <VStack alignItems="center" justifyContent="center" mt={10}>
                <Image
                  source={fefef}
                  alt="No data found"
                  resizeMode="contain"
                  style={{ width: 200, height: 200 }}
                />
                <Text mt={4} color="coolGray.600" fontFamily="Poppins-SemiBold">
                  No Over-Speeding Data Found
                </Text>
              </VStack>
            ) : (
              <>
                {vehicles[0] && (
                  <Box borderRadius="md" mb={1.5} marginX={3} >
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
                {/* FROM (once) */}
                {vehicles.length > 0 && (

                  <Box bg="green.500" px={4} py={3} borderRadius="md" shadow={2} mb={2}>
                    <Text fontSize="sm" color="white" textAlign="center" fontFamily="Poppins-SemiBold">
                      From :   {userData?.jurisdictionFrom?.trim()}
                    </Text>
                  </Box>
                )}

                {/* Timeline Cards */}
                {vehicles.map((item, idx) => (
                  <HStack
                    key={item.id}
                    alignItems="flex-start"
                    space={4}
                    mb={6}
                  >
                    <VStack alignItems="center">
                      <Circle size={4} bg="purple.500" />
                      {idx !== vehicles.length - 1 && (
                        <Box w="1px" flex={1} bg="gray.300" />
                      )}
                    </VStack>

                    <Box
                      flex={1}
                      bg="blueGray.50"
                      borderRadius="lg"
                      borderWidth={1}
                      borderColor="coolGray.200"
                      p={4}
                      shadow={2}
                    >
                      <HStack justifyContent="flex-end" mt={2}>
                        <Button
                          size="sm"
                          bg={item.isCompleted ? 'gray.400' : '#ffc107'}
                          px={4}
                          py={2}
                          borderRadius="md"
                          _text={{
                            color: item.isCompleted ? 'white' : 'black',
                            fontFamily: 'Poppins-SemiBold',
                          }}
                          isDisabled={item.isCompleted}
                          onPress={() => {
                            if (!item.isCompleted) {
                              setSelectedSosId(item.id);
                              setShowCatcherModal(true);
                            }
                          }}
                        >
                          {item.isCompleted ? 'Catcher Added' : 'Add Catcher'}
                        </Button>
                         <HStack space={6} alignItems="center">

                          <Pressable
                            onPress={() => {
                              setSelectedSosId(item.id);
                              setShowCatcherModal(false);
                            }}
                          />
                          <HStack space={6} alignItems="center">
                            {item.isCompleted && (
                              <Pressable
                                onPress={() => {
                                  setSelectedId(item?.cosid)
                                  setOverSpeedshowCatcherModal(true);
                                }}
                              >
                                <Icon
                                  as={MaterialIcons}
                                  name="visibility"
                                  size="md"
                                  color="black"
                                />
                              </Pressable>
                            )}
                          </HStack>

                        </HStack>
                      </HStack>


                      <HStack
                        justifyContent="space-between"
                        alignItems="center"
                        mb={2}
                      >
                        <Text
                          fontSize="sm"
                          color="coolGray.800"
                          bold
                          style={{ fontFamily: 'Poppins-SemiBold' }}
                        >
                          {item.vName} ({item.vType})
                        </Text>
                       
                      </HStack>
                      <HStack justifyContent="space-between" alignItems="center">
                        <VStack flex={1} space={1}>
                          <Text fontSize="sm" color="coolGray.600" fontFamily="Poppins-SemiBold">
                            Vehicle No: {item.vNumber}
                          </Text>
                          <Text fontSize="sm" color="coolGray.600" fontFamily="Poppins-SemiBold">
                            Color: {item.vColor}
                          </Text>
                          <Text fontSize="xs" color="blue.500" fontFamily="Poppins-SemiBold">
                            Date: {item.indate}
                          </Text>
                        </VStack>
                        <VStack alignItems="center" ml={2}>
                          <Icon
                            as={MaterialIcons}
                            name="arrow-downward"
                            size={5}
                            color="red.500"
                          />
                          <Image
                            source={{ uri: item.carImg }}
                            alt="Vehicle"
                            borderRadius={10}
                            mt={2}
                            style={{ width: 60, height: 60 }}
                          />
                        </VStack>
                      </HStack>
                    </Box>
                  </HStack>
                ))}

                {/* TO (once) */}
                {vehicles.length > 0 && (
                  <Box bg="purple.600" px={4} py={3} borderRadius="md" shadow={2}>
                    <Text fontSize="sm" color="white" textAlign="center" fontFamily="Poppins-SemiBold">
                      To : {userData?.jurisdictionTo?.trim()}
                    </Text>
                  </Box>

                )}
              </>
            )}
          </ScrollView>

          {/* Modals */}
          <OverSpeedModelOpen
            showModal={showReportModal}
            setShowModal={setShowReportModal}
          />
          <OverSpeedingCatcherModelOpen
            showCatcherModal={showCatcherModal}
            setShowCatcherModal={setShowCatcherModal}
            sosid={selectedSosId}
          />
          <OverSpeedCatcherViewModel
            OverSpeedshowCatcherModal={OverSpeedshowCatcherModal}
            setOverSpeedshowCatcherModal={setOverSpeedshowCatcherModal}
            id={selectedId}
          />
        </>
      )}
    </SafeAreaView>
  );
};

export default Index;
