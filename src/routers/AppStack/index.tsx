import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { NativeModules } from 'react-native';
import { ParkVehicleAllView, BeltViolationView, CatcherPage, CattleCrossing, DrunkenDrivingView, HomeScreen, IncidentReportView, OverSpeedingView, ParkedVehiclesView, SettingsScreen, SingleJumbingView, UnderageDriving, WrongWayView} from '../../screens';

const Stack = createNativeStackNavigator();

interface Props {
  screeName: 'ConnectApps' | 'WelcomeScreen';
}

const Index = (props: Props) => {
  const { Auth } = NativeModules;
  //  const ln = useDict();

  const isAppLoadingFirstTime: boolean = Auth.getBool('isAppLoadingFirstTime');


  function getInitialScreenName() {
    return isAppLoadingFirstTime ? 'ConnectApps' : (props?.screeName ? props.screeName : 'Home');
  }

  return (
    <NavigationContainer  >
      <Stack.Navigator initialRouteName={getInitialScreenName()}>

        <Stack.Screen
          component={HomeScreen}
          name="HomeScreen"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          component={SettingsScreen}
          name="SettingScreen"
          options={{ headerShown: false }}
        />

 <Stack.Screen
          component={CatcherPage}
          name="CatcherPage"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={DrunkenDrivingView}
          name="DrunkenDrivingView"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={OverSpeedingView}
          name="OverSpeedingView"
          options={{ headerShown: false }}
        />
          <Stack.Screen
          component={ParkedVehiclesView}
          name="ParkedVehiclesView"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={IncidentReportView}
          name="IncidentReportView"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={BeltViolationView}
          name="BeltViolationView"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={CattleCrossing}
          name="CattleCrossing"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={UnderageDriving}
          name="UnderageDriving"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={WrongWayView}
          name="WrongWayView"
          options={{ headerShown: false }}
        />
         <Stack.Screen
          component={SingleJumbingView}
          name="SingleJumbingView"
          options={{ headerShown: false }}
        />
<Stack.Screen
          component={ParkVehicleAllView}
          name="ParkVehicleAllView"
          options={{ headerShown: false }}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Index;
