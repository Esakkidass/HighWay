import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../../screens';
import { AuthStackScreens } from './type';
import React from 'react';
import LoginScreen from '../../screens/LoginScreen/LoginScreen';

const Stack = createNativeStackNavigator();
interface Props {
  screeName: AuthStackScreens;
}

const Index = (props: Props) => {
  return (
    <Stack.Navigator initialRouteName={props.screeName}>
     <Stack.Screen
        component={LoginScreen}
        name="LoginScreen"
        options={{ headerShown: false }}
      />
              {/* <Stack.Screen
                component={CatcherPage}
                name="CatcherPage"
                options={{ headerShown: false }}
              /> */}
      {/* <Stack.Screen
        component={Login}
        name="Login"
        options={{ headerShown: false }}
      /> */}
      {/* <Stack.Screen
        component={LMSLogin}
        name="LMSLogin"
        options={{ headerShown: false }}
      /> */}
      {/* <Stack.Screen
        component={SignUp}
        name="SignUp"
        options={{ headerShown: false }}
      /> */}
      {/* <Stack.Screen
        component={GetUserDetailScreen}
        name="GetUserDetailScreen"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        component={OtpScreen}
        name="OtpScreen"
        options={{ headerShown: false }}
      /> */}

    </Stack.Navigator>
  );
};

export default Index;
