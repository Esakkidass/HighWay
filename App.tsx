/* eslint-disable react/no-unstable-nested-components */
import { extendTheme, NativeBaseProvider, StatusBar, useColorMode } from 'native-base';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { StateProvider } from './src/context/StateContext';
import Routers from './src/routers';
import { colors } from './src/styles';
import { PaperProvider } from 'react-native-paper';
import { LocationProvider } from './src/context/LocationContext';

const theme = extendTheme({
  colors: {
    ...colors,
  },
  // fonts: {
  //   heading: "ArialCE",
  //   body: "ArialCE",
  //   mono: "ArialCE",
  // },
  useSystemColorMode: false,
  components: {
    Text: {
      defaultProps: {
        fontSize: 'xs',
      },
    },
    Button: {
      defaultProps: {
        fontSize: 'xs',
        backgroundColor: 'primary.900',
        _disabled: {
          opacity: 0.7,
        },
      },
    },
    Pressable: {
      defaultProps: {
        _pressed: {
          opacity: 0.8,
        },
      },
    },
  },
});

type MyThemeType = typeof theme;
declare module 'native-base' {
  interface ICustomTheme extends MyThemeType { }
}

export default function App() {

  function CustomStatusBar() {
    const { colorMode } = useColorMode();
    const isDarkMode = colorMode === 'dark';
    return (
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#4a5759' : '#E9EED9'}
      />
    );
  }

  // useEffect(() => {
  //   const requestNotificationPermission = async () => {
  //     try {
  //       const response = (PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
  //       console.log('Permission Response:', response);
  //     } catch (error) {
  //       console.error('Error requesting notification permission:', error);
  //     }
  //   };

  //   requestNotificationPermission();
  // }, []);

  return (
    <StateProvider>
      <AuthProvider>
        <SafeAreaProvider>
          <PaperProvider>
            <LocationProvider>
              <NativeBaseProvider theme={theme}>
                <CustomStatusBar />
                <Routers />

              </NativeBaseProvider>
            </LocationProvider>
          </PaperProvider>
        </SafeAreaProvider>
      </AuthProvider>
    </StateProvider>
  );
}
