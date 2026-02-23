/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react';
import {
  Box,
  Text,
  Image,
  Divider,
  Row,
  Popover,
  Pressable,
  HStack,
  Icon,
} from 'native-base';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TnLogo from '../../assets/image/tnpolice.png';
import { colors } from '../../styles';
import profile from '../../assets/image/profile.png';
import { useAuthContext } from '../../hooks';
import { ArrowBackIcon } from 'native-base';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Alert, Linking } from 'react-native';
import config from '../../config';

const Index = () => {
  const auth = useAuthContext();
  const navigation = useNavigation();
  const route = useRoute();
  const [userData, setUserData] = useState<any>(null);
  const [showUpdateBox, setShowUpdateBox] = useState(false);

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

  const handleSignOut = () => {
    auth.logout();
  };

  return (
    <Box bg="white">
      <Box>
        <Row justifyContent="space-between" alignItems="center" px={3} py={2}>
          <Row alignItems="center" space={2}>
            {route.name !== 'HomeScreen' && (
              <Pressable onPress={() => navigation.goBack()}>
                <ArrowBackIcon size="5" color={colors.secondary[900]} />
              </Pressable>
            )}
            <Box width={1} />
            <Image source={TnLogo} alt="TN Logo" width={35} height={35} />
          </Row>
          <Text fontSize="md" fontFamily="Poppins-SemiBold" color={colors.secondary[900]}>
            TNRSAPP
          </Text>

          <Popover
            placement="bottom right"
            trigger={(triggerProps) => (
              <Pressable {...triggerProps}>
                <Row alignItems="center" space={3}>
                  <Pressable
                    onPress={() =>
                      Alert.alert(
                        'App Info',
                        'If you face any issues, try clearing the cache in your app settings.',
                        [{ text: 'OK' }]
                      )
                    }>
                    <Icon as={MaterialIcons} name="info" size="5" color={colors.secondary[900]} />
                    <Text style={{ fontSize: 8 }}>{config.version}</Text>
                  </Pressable>
                  <Image
                    source={profile}
                    alt="Profile Image"
                    width={35}
                    height={35}
                    borderRadius={25}
                  />
                </Row>
              </Pressable>
            )}
          >

            <Popover.Content accessibilityLabel="User Menu" borderRadius="xl" w="72" mr={2}>
              <Popover.Arrow />
              <Popover.CloseButton />
              <Popover.Body alignItems="center">
                <Image
                  source={profile}
                  alt="Profile"
                  width={50}
                  height={50}
                  borderRadius={30}
                  mb={3}
                />

                {userData ? (
                  <>
                    <Row alignItems="center" justifyContent="center" space={2}>
                      <Text fontSize="lg" fontFamily="Poppins-SemiBold">
                        {userData.lname || 'No Name'}
                      </Text>
                      <Text color="green.500" fontSize="sm" fontFamily="Poppins-SemiBold">
                        Active
                      </Text>
                    </Row>

                    <Text fontSize="sm" mt={1} color="gray.600" fontFamily="Poppins-SemiBold">
                      {userData.sectorFrom} - {userData.sectorTo}
                    </Text>

                    <Text fontSize="sm" color="gray.600" textAlign="center" fontFamily="Poppins-SemiBold">
                      {userData.jurisdictionFrom?.trim()} - {userData.jurisdictionTo}
                    </Text>

                    <Text fontSize="sm" color="gray.800" textAlign="center" mt={1} fontFamily="Poppins-SemiBold">
                      {userData.userName}
                    </Text>
                  </>
                ) : (
                  <Text fontSize="sm" color="gray.500">
                    Loading user data...
                  </Text>
                )}

                <Pressable onPress={() => setShowUpdateBox(!showUpdateBox)} />
                <Pressable
                  onPress={() =>
                    Linking.openURL('http://tnrsa.tn.gov.in/apk/highwaypatrol_v1.0.0.apk')
                  }
                  bg={'blue.500'}
                  rounded="md"
                  m={2}
                  p={3}
                  alignItems="center"
                  _pressed={{ bg: 'red.600' }}
                  width={'40%'}
                  alignSelf={'center'}>
                  <Text color="white" fontFamily="Poppins-SemiBold">Update</Text>
                </Pressable>
                <Pressable
                  onPress={handleSignOut}
                  bg={'red.600'}
                  rounded="md"
                  m={2}
                  p={3}
                  alignItems="center"
                  _pressed={{ bg: 'red.600' }}
                  width={'40%'}
                  alignSelf={'center'}>
                  <Text color="white" fontFamily="Poppins-SemiBold">Logout</Text>
                </Pressable>
              </Popover.Body>
            </Popover.Content>
          </Popover>
        </Row>
      </Box>
      <Divider thickness={1.5} bg="gray.400" />
    </Box>
  );
};

export default Index;
