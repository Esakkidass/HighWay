import React from 'react';
import { SafeAreaView, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import { Center, Text } from 'native-base';
import egew from '../../assets/lottie/seirananimat.json';

const { width } = Dimensions.get('window');

const LoadingScreen = ({ message = 'Loading...' }: { message?: string }) => (
  <SafeAreaView style={{ flex: 1 }}>
    <Center flex={1}>
      <LottieView
        source={egew}
        autoPlay
        loop
        style={{ width: width * 0.6, height: width * 0.6 }}
      />
      <Text mt={4} fontSize="md" color="gray.600">
        {message}
      </Text>
    </Center>
  </SafeAreaView>
);

export default LoadingScreen;
