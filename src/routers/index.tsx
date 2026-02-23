import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { KeyboardAvoidingView } from 'native-base';

import { LoadingOverlay } from '../components';
import { useAuthContext, useStateContext } from '../hooks';
import { navigationRef } from './navigation';

import LoginScreen from '../screens/LoginScreen/LoginScreen';
import BottomNavigation from './BottomNavigation/BottomNavigation';
import { HomeStack } from './BottomNavigation/stacks';

export default function Router() {
  const auth = useAuthContext();
  const state = useStateContext();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Shortened from 3000ms if you just want quick splash
    return () => clearTimeout(timer);
  }, []);

  const renderStack = () => {
    if (isLoading) {
      return <LoadingOverlay isLoading message="Loading..." />;
    }

    if (auth.isAuthenticated) {
      return (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <HomeStack />
        </KeyboardAvoidingView>
      );
    } else {
      return <LoginScreen />;
    }
  };

  return (
    <NavigationContainer ref={navigationRef}>
      {renderStack()}
      <LoadingOverlay {...state.loadingState} />
    </NavigationContainer>
  );
}
