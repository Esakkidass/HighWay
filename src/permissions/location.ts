import { PermissionsAndroid, Platform, Alert, BackHandler, NativeModules } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';
const { DeviceModule } = NativeModules;
const getLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert(
          'Missing Permission!',
          'Enable Location permission in settings',
          [
            {
              text: 'Exit',
              onPress: () => {
                console.log('Permission denied');
                // BackHandler.exitApp();
              },
            },
          ],
        );
      }
    } catch (err) {
      console.warn(err);
    }
  } else if (Platform.OS === 'ios') {
    Geolocation.requestAuthorization();
  }
};

export default getLocationPermission;

export const requestLocationPermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      const statuses = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      ]);

      const fineLocationGranted = statuses[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === PermissionsAndroid.RESULTS.GRANTED;
      const coarseLocationGranted = statuses[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION] === PermissionsAndroid.RESULTS.GRANTED;

      console.log('Fine location granted:', fineLocationGranted);
      console.log('Coarse location granted:', coarseLocationGranted);

      return fineLocationGranted || coarseLocationGranted;
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  } else {
    try {
      const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      console.log('iOS Location permission:', result);
      return result === RESULTS.GRANTED;
    } catch (err) {
      console.warn('iOS Permission error:', err);
      return false;
    }
  }
};

export  const checkIfLocationEnabled = async () => {
  const isEnabled = await DeviceInfo.isLocationEnabled();
  if (!isEnabled) {
      Alert.alert(
          'GPS Not Enabled',
          'Please enable GPS to access your location.',
          [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Enable GPS', onPress: () => openLocationSettings() },
          ],
          { cancelable: false }
      );
  }
  return isEnabled;
};
const openLocationSettings = () => {
  DeviceModule.openLocationSourceSettings();
};
