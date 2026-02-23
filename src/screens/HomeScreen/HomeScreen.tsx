/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import locatani from '../../assets/lottie/seirananimat.json';

import {
  Box,
  VStack,
  HStack,
  Pressable,
  Image,
  Text,
  ScrollView,
} from 'native-base';

import { navigation } from '../../routers/navigation';

import speed from '../../assets/image/speed.png';
import drunk from '../../assets/image/drunk.png';
import noparking from '../../assets/image/noparking.png';
import incident from '../../assets/image/incident.png';
import nohelmet from '../../assets/image/nohelmet.png';
import cattle from '../../assets/image/cattle.png';
import underage from '../../assets/image/underage.png';
import wrongway from '../../assets/image/wrongway.png';
import signal from '../../assets/image/signal.png';
import sleep from '../../assets/image/sleep.png';
import { Header } from '../../components';
import useLocationContext from '../../hooks/useLocation';
import LottieView from 'lottie-react-native';
import animationRef from '../../assets/lottie/seirananimat.json';

const ViolationsScreen = () => {
  const location = useLocationContext();
  const [loading, setLoading] = useState(true);
  const data = [
    { title: 'Over Speeding / Risky Driving', image: speed, screen: 'OverSpeedingView' },
    { title: 'Drunken Driving', image: drunk, screen: 'DrunkenDrivingView' },
    { title: 'Parked Vehicles', image: noparking, screen: 'ParkedVehiclesView' },
    { title: 'Incident Report', image: incident, screen: 'IncidentReportView' },
    { title: 'Helmet / Seat Belt Violation', image: nohelmet, screen: 'BeltViolationView' },
    { title: 'Pedestrian / Cattle Crossing', image: cattle, screen: 'CattleCrossing' },
    { title: 'Underage Driving', image: underage, screen: 'UnderageDriving' },
    { title: 'Wrong Way Driving', image: wrongway, screen: 'WrongWayView' },
    { title: 'Signal Jumping', image: signal, screen: 'SingleJumbingView' },
    { title: 'Driver Sleeping', image: sleep, screen: 'DriverSleepingView' },
  ];

  const chunkedData = [];
  for (let i = 0; i < data.length; i += 2) {
    chunkedData.push(data.slice(i, i + 2));
  }
useEffect(() => {
    async function fetchLocation() {
      console.log('Fetching location...');
      const loc = await location.fetchLocationDetails();
      console.log('Location Home:', loc);
      setLoading(false);
    }
    fetchLocation();
  }, []);
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
        <LottieView
          ref={animationRef}
          source={locatani}
          autoPlay
          loop
          style={{ width: 200, height: 200 }}
        />
        <Text mt={4} fontSize="lg" color="gray.600">
          Fetching your location...Thanks for Your Patience...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <Header />
      <ScrollView flex={1} bg="white">
        <VStack space={4} mt={4} px={4}>
          {chunkedData.map((row, rowIndex) => (
            <HStack key={rowIndex} justifyContent="space-between">
              {row.map((item, index) => (
                <Pressable
                  key={index}
                  w="48%"
                  bg="gray.100"
                  p={4}
                  rounded="lg"
                  shadow={1}
                  alignItems="center"
                  onPress={() => navigation.navigate(item.screen)}
                >
                  <Image
                    source={item.image}
                    alt={item.title}
                    size="lg"
                    resizeMode="contain"
                  />
                  <Text
                    mt={2}
                    fontSize="sm"
                    textAlign="center"
                    fontFamily="Poppins-SemiBold"
                  >
                    {item.title}
                  </Text>
                </Pressable>
              ))}
            </HStack>
          ))}
        </VStack>
        <Box h={24} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ViolationsScreen;
