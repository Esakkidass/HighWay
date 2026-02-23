import React from 'react';
import {
  Text,
  VStack,
  HStack,
  Divider,
  Pressable,
  Icon,
  ScrollView,
  useColorMode,
  useColorModeValue,
  Switch,
} from 'native-base';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Header } from '../../components';
import { navigation } from '../../routers/navigation';
import { useAuthContext } from '../../hooks';
import { ToastAndroid } from 'react-native';

export default function SettingsScreen() {
  const auth = useAuthContext();
  const { colorMode, toggleColorMode } = useColorMode();

  const bgColor = useColorModeValue('gray.100', 'gray.700');
  const pressedBgColor = useColorModeValue('gray.200', 'gray.600');
  const textColor = useColorModeValue('black', 'white');

  const settingsOptions = [
    { label: 'Account', icon: 'person', screen: 'AccountSettings' },
    { label: 'Notifications', icon: 'notifications', screen: 'NotificationSettings' },
    { label: 'Privacy', icon: 'lock', screen: 'PrivacySettings' },
    { label: 'Help & Support', icon: 'help-outline', screen: 'HelpSupport' },
  ];

  const handleLogout = () => {
  auth.logout();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <ScrollView>
        <Divider my={2} />

        <VStack space={2} px={4}>
          {settingsOptions.map((item, index) => (
            <Pressable
              key={index}
              onPress={() => navigation.navigate(item.screen)}
              rounded="md"
              p={3}
              bg={bgColor}
              _pressed={{ bg: pressedBgColor }}
              flexDirection="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <HStack space={3} alignItems="center">
                <Icon as={MaterialIcons} name={item.icon} size="sm" color="blue.500" />
                <Text fontSize="md" color={textColor}>{item.label}</Text>
              </HStack>
              <Icon as={MaterialIcons} name="chevron-right" size="sm" color="gray.400" />
            </Pressable>
          ))}

          {/* Dark Mode Toggle */}
          <Pressable
            rounded="md"
            p={3}
            bg={bgColor}
            _pressed={{ bg: pressedBgColor }}
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <HStack space={3} alignItems="center">
              <Icon as={MaterialIcons} name="brightness-6" size="sm" color="yellow.400" />
              <Text fontSize="md" color={textColor}>Dark Mode</Text>
            </HStack>
            <Switch
              isChecked={colorMode === 'dark'}
              onToggle={toggleColorMode}
              offTrackColor="gray.300"
              onTrackColor="yellow.400"
            />
          </Pressable>
        </VStack>

        <Divider my={4} />

        <Pressable
          onPress={handleLogout}
          bg="red.500"
          rounded="md"
          m={2}
          p={3}
          alignItems="center"
          _pressed={{ bg: 'red.600' }}
          width={'40%'}
          alignSelf={'center'}>
          <Text color="white" fontFamily="Poppins-SemiBold">Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
