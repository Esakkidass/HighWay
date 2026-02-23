/* eslint-disable prettier/prettier */


import React, { useEffect, useState } from 'react';
import {
  HandleLoadingStateTypeFunction,
  LoadingStateType,
  StateContextProps,
  StateProviderProps,
} from './type';
import { LanguageType } from '../../@types';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const StateContext = React.createContext<StateContextProps>(
  {} as StateContextProps,
);

export const StateProvider = ({ children }: StateProviderProps) => {
  const [loadingState, setLoadingState] = useState<LoadingStateType>({
    isLoading: false,
    label: 'Loading...',
  });
  const handleLoadingState: HandleLoadingStateTypeFunction = (
    isLoading: boolean,
    label: string = 'Loading...',
  ) => {
    setLoadingState({ isLoading, label });
  };
  const [error, setError] = useState<string | null>(null);

  // languages

  const [language, setLanguage] = useState<LanguageType>('en');
  async function changeLanguage(Language: LanguageType) {
    try {
      await AsyncStorage.setItem('language', Language);
      // console.log('<><>< language',Language);
      setLanguage(Language);
    } catch (errors) {
      console.error('Error setting language:', errors);
    }
  }


  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const storedLanguage = await AsyncStorage.getItem('language');
        if (storedLanguage) {
          setLanguage(storedLanguage as LanguageType);
        }
      } catch (errors) {
        console.error('Error loading language:', errors);
      }
    };

    loadLanguage();
  }, []);

  // device info

  const [deviceInfo, setDeviceInfo] = useState({
    androidVersion: '',
    deviceModel: '',
    osVersion: '',
    manufacturerOS: '',
  });

  useEffect(() => {
    getDeviceInfo();
  }, []);

  const getDeviceInfo = async () => {
    try {
      const androidVersion = await DeviceInfo.getSystemVersion();
      const deviceModel = await DeviceInfo.getModel();
      const osVersion = await DeviceInfo.getSystemVersion();
      const manufacturerOS = await DeviceInfo.getSystemName();

      setDeviceInfo({ androidVersion, deviceModel, osVersion, manufacturerOS });
    } catch (errors) {
      console.error('Error getting device info: ', errors);
    }
  };


  const value: StateContextProps = {
    error,
    setError,
    deviceInfo,
    changeLanguage,
    language,
    loadingState,
    handleLoadingState,
  };
  return (
    <StateContext.Provider value={value}>{children}</StateContext.Provider>
  );
};
