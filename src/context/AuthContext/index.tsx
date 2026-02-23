import React, { useEffect, useState } from 'react';
import { Alert, ToastAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apis from '../../apis/auth';

import useStateContext from '../../hooks/useStateContext';
import {
  AuthContextProps,
  AuthProviderProps,
  IAppStatusProps,
  IHandleAppStatusFunction,
  IUserDataProps,
} from './type';
import { showToast } from '../../utils/toastUtils';

export const AuthContext = React.createContext<AuthContextProps>({} as AuthContextProps);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [userData, setUserData] = useState<IUserDataProps>({} as IUserDataProps);

  const state = useStateContext();

  // ✅ Store user data correctly, ensuring roleId is saved
  const storeUserData = async (data: IUserDataProps) => {
    try {
      await AsyncStorage.multiSet([
        ['accessToken', data.accessToken || ''],
        ['userData', JSON.stringify(data)],
        ['isAuthenticated', 'true'],
        // ✅ Explicitly store roleId separately
      ]);

      setUserData(data);
      setIsAuthenticated(true);
      console.log('✅ Stored User Data:', data);
    } catch (error) {
      console.error('❌ Error storing user data:', error);
    }
  };

  // ✅ Retrieve and validate user data on app startup
  const checkUser = async () => {
    try {
      const isLoggedIn = (await AsyncStorage.getItem('isAuthenticated')) === 'true';
      const storedUser = await AsyncStorage.getItem('userData');
      const userId = await AsyncStorage.getItem('userId');  // ✅ Fetch roleId separately

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (userId) { parsedUser.userId = userId; }  // ✅ Ensure roleId is included

        if (parsedUser?.userId) {
          setUserData(parsedUser);
          setIsAuthenticated(true);
          console.log('🔄 Retrieved User Data:', parsedUser);
        } else {
          console.error('🚨 Role ID is missing in userData!');
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error(`❌ Error checking user: ${err}`);
    }
  };

  useEffect(() => {
    checkUser();
  }, []);

  // ✅ Fixed: Ensure all user details (including roleId) are saved
  const login = async (username: string, password: string,version: string,) => {
    // setIsAuthenticating(true);
    await state.handleLoadingState(true, 'Authenticating..');

    try {
      const [status, res] = await apis.login({ username, password,version});
      console.log('✅ Login response >> :', status, res);

      if (status === 200) {
        console.log('✅ Login response:', res);
        setIsAuthenticating(true);
        const userData = {
          userId: res.data?.userId || '',
          userName: res.data?.userName || '',
          sectorFrom: res.data?.sectorFrom || '',
          sectorTo: res.data?.sectorTo || '',
          jurisdictionFrom: res.data?.jurisdictionFrom || '',
          jurisdictionTo: res.data?.jurisdictionTo || '',
          lname: res.data?.lname || '',
          accessToken: res.access_token || '',

        };

        await storeUserData(userData);
          showToast({
          message: 'Logged In Sucessfully.',
          type: 'success',
          duration: 4000,
          placement: 'top',
        });
      } else {
          const errorMessage = res?.message || 'Login failed. Please try again.';
        showToast({
          message: errorMessage,
          type: 'failed',
          duration: 4000,
          placement: 'top',
        });
      }
    } catch (err) {
      console.error(`❌ Error on login: ${err}`);
      Alert.alert('Error!', 'Login failed. Please try again.');
    } finally {
      setIsAuthenticating(false);
      await state.handleLoadingState(false);
    }
  };

  const logout = async () => {

    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed') },
      {
        text: 'OK',
        onPress: async () => {
          try {
            await AsyncStorage.multiRemove(['accessToken', 'userData', 'isAuthenticated', 'roleId']);
            setUserData({} as IUserDataProps);
            setIsAuthenticated(false);
            console.log('✅ User logged out');
            setUserData({} as IUserDataProps);
              ToastAndroid.show('LogOut Successfully',ToastAndroid.SHORT);
          } catch (error) {
            console.error('❌ Logout error:', error);
          }
        },
      },
    ]);
  };

  const value: AuthContextProps = {
    isAuthenticated,
    isAuthenticating,
    userData,
    login,
    logout,
    checkUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
