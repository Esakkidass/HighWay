/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Box, Button, Center, HStack, Text, VStack } from 'native-base';
import {
  Image,
  ImageBackground,
  Modal,
  Pressable,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import { TextInput } from 'react-native-paper';

import tnpolicelogo from '../../assets/image/tnpolice.png';
import bglogo from '../../assets/image/bglogo.jpg';
import bonton from '../../assets/image/Bontonbacklogo.png';

import useAuth from '../../hooks/useAuth';
import config from '../../config';
import { showToast } from '../../utils/toastUtils';

import UpdateApp from '../../components/UpdateApp';

type VersionInfo = {
  version: string;
  newVersion: string;
  forceUpdate?: boolean;
};

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const auth = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [showUpdateButton, setShowUpdateButton] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const [versionInfo, setVersionInfo] = useState<VersionInfo>({
    version: config.version,
    newVersion: 'New Version',
    forceUpdate: true,
  });

  const validateFields = () => {
    if (username.trim().length < 4) {
      showToast({
        message: 'User Name must be minimum of 4 digits',
        type: 'warning',
        duration: 3000,
        placement: 'top',
      });
      return false;
    }

    if (password.trim().length < 4) {
      showToast({
        message: 'Password must be at least 4 characters',
        type: 'warning',
        duration: 3000,
        placement: 'top',
      });
      return false;
    }

    return true;
  };

  // ✅ popup open helper
  const openUpdatePopup = (resp: any) => {
    setErrorMsg('');

    setVersionInfo({
      version: config.version,
      newVersion:
        resp?.data?.newVersion ||
        resp?.newVersion ||
        resp?.data?.latestVersion ||
        resp?.data?.version ||
        'New Version',
      forceUpdate: resp?.data?.forceUpdate ?? true,
    });

    setShowUpdateButton(true);
  };

  const handleLogin = async () => {
    if (!validateFields()) return;

    setLoading(true);
    setErrorMsg('');
    setShowUpdateButton(true);

    try {
      const result: any = await auth.login(username.trim(), password.trim(), config.version);
      console.log('LOGIN RESULT =>', result);

      if (Array.isArray(result)) {
        const [status, response] = result;

        console.log('STATUS =>', status);
        console.log('RESPONSE =>', response);

        if (status === 200 && response?.success) {
          setLoading(false);
          navigation.navigate('HomeScreen');
          return;
        }
        const displayMsg = String(
          response?.message ??
          response?.error ??
          response?.msg ??
          response?.data?.message ??
          response?.data?.error ??
          response?.data?.msg ??
          response?.code ??
          response?.data?.code ??
          ''
        ).trim();

        const msgLower = displayMsg.toLowerCase();
        const raw = JSON.stringify(response ?? {}).toLowerCase();

        const isUpdateRequired =
          status === 426 ||
          Number(response?.statusCode ?? response?.status_code ?? 0) === 426 ||
          msgLower.includes('version') ||
          msgLower.includes('update') ||
          msgLower.includes('upgrade') ||
          raw.includes('version_error') ||
          raw.includes('version mismatch') ||
          raw.includes('forceupdate') ||
          raw.includes('newversion');

        setLoading(false);

        if (isUpdateRequired) {
          console.log('✅ UPDATE REQUIRED -> OPEN POPUP');
          openUpdatePopup(response);
          return;
        }

        // ✅ normal errors only
        setErrorMsg(displayMsg || 'Invalid username or password');
        return;
      }

      // ✅ CASE 2: API returns object
      if (typeof result === 'object') {
        if (result?.success) {
          setLoading(false);
          navigation.navigate('HomeScreen');
          return;
        }

        const displayMsg = String(
          result?.message ??
          result?.error ??
          result?.msg ??
          result?.data?.message ??
          result?.data?.error ??
          result?.data?.msg ??
          result?.code ??
          result?.data?.code ??
          ''
        ).trim();

        const msgLower = displayMsg.toLowerCase();
        const raw = JSON.stringify(result ?? {}).toLowerCase();

        const isUpdateRequired =
          Number(result?.statusCode ?? result?.status_code ?? 0) === 426 ||
          msgLower.includes('version') ||
          msgLower.includes('update') ||
          msgLower.includes('upgrade') ||
          raw.includes('version_error') ||
          raw.includes('version mismatch') ||
          raw.includes('forceupdate') ||
          raw.includes('newversion');

        setLoading(false);

        if (isUpdateRequired) {
          console.log('✅ UPDATE REQUIRED (object) -> OPEN POPUP');
          openUpdatePopup(result);
          return;
        }

        setErrorMsg(displayMsg || 'Invalid username or password');
        return;
      }

      setLoading(false);
      setErrorMsg('Login failed (Invalid response format)');
    } catch (e) {
      console.log('Login error:', e);
      setLoading(false);
      setErrorMsg('Login failed. Please try again.');
    }
  };

  return (
    <Box flex={1}>
      <ImageBackground
        source={bglogo}
        style={styles.bg}
        resizeMode="cover"
        imageStyle={{ opacity: 0.6 }}
      >
        <View style={styles.overlay} />

        <Box flex={1} px={4} pt={10}>
          <Center flex={1}>
            <Box bg="white" p={6} borderRadius="xl" width="100%" shadow={6}>
              <HStack alignItems="center" justifyContent="center" mb={5} space={4}>
                <Image source={tnpolicelogo} style={styles.logo} resizeMode="contain" />
                <VStack alignItems="center">
                  <Text fontSize="lg" fontWeight="semibold">
                    Tamil Nadu
                  </Text>
                  <Text fontSize="lg" fontWeight="semibold" color="amber.600">
                    Highway Patrol
                  </Text>
                </VStack>
              </HStack>

              <Text textAlign="center" fontSize="md" mb={2} fontFamily="Poppins-SemiBold">
                Portal Login
              </Text>

              <VStack space={3}>
                <Text fontSize="sm" fontWeight="medium" fontFamily="Poppins-SemiBold">
                  Username
                </Text>

                <TextInput
                  mode="flat"
                  value={username}
                  placeholder="User Name"
                  onChangeText={t => {
                    setUsername(t);
                    setErrorMsg('');
                    setShowUpdateButton(false);
                  }}
                  style={styles.input}
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                />

                <Text fontSize="sm" fontWeight="medium" mt={2} fontFamily="Poppins-SemiBold">
                  Password
                </Text>

                <TextInput
                  mode="flat"
                  value={password}
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  onChangeText={t => {
                    setPassword(t);
                    setErrorMsg('');
                    setShowUpdateButton(false);
                  }}
                  style={styles.input}
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  right={
                    <TextInput.Icon
                      icon={showPassword ? 'eye-off' : 'eye'}
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                />

                {errorMsg ? (
                  <Text fontSize="xs" color="red.500" mt={2} textAlign="center">
                    {errorMsg}
                  </Text>
                ) : null}

                <Button
                  mt={4}
                  bg="#009EF7"
                  borderRadius="xl"
                  alignSelf="center"
                  width="64"
                  onPress={handleLogin}
                  isDisabled={loading}
                >
                  {loading ? (
                    <HStack space={2} alignItems="center">
                      <ActivityIndicator color="white" />
                      <Text color="white" fontFamily="Poppins-SemiBold" fontWeight="600">
                        Please Wait...
                      </Text>
                    </HStack>
                  ) : (
                    <Text
                      color="white"
                      fontFamily="Poppins-SemiBold"
                      fontSize="md"
                      fontWeight="600"
                    >
                      LOGIN
                    </Text>
                  )}
                </Button>

              </VStack>
            </Box>
          </Center>

          <VStack alignItems="center" mt={4} mb={2}>
            <Image source={bonton} style={styles.bonton} resizeMode="contain" />
          </VStack>

          <Box position="absolute" bottom={3} width="100%" alignItems="center">
            <Text fontSize="xs" color="gray.100" mb="8">
              Version - <Text fontWeight="bold">{config.version}</Text>
            </Text>
          </Box>
        </Box>
      </ImageBackground>

      {/* ✅ Modal should be OUTSIDE ImageBackground (important) */}
      {/* ✅ Update Modal */}
      <Modal
        visible={showUpdateButton}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <View style={styles.modalWrapper}>
          <Pressable style={StyleSheet.absoluteFillObject} />

          <View style={styles.bottomSheet}>
            <UpdateApp versionInfo={versionInfo} visible={showUpdateButton} />
          </View>
        </View>
      </Modal>



    </Box>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  logo: { width: 70, height: 70 },
  input: { backgroundColor: '#f3f3f3', borderRadius: 8, height: 45 },
  bonton: { width: '100%', height: 30 },
  modalWrapper: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },

  bottomSheet: {
    flex: 1,
    justifyContent: 'flex-end',
  },

});
