/* eslint-disable prettier/prettier */


import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { colors } from '../../../../styles';
import { FarmerContactDetail, FarmerLandDetail, FarmerRegister, ImageUploadScreen, SettingsScreen, ViewImageScreen, WaterTypeScreen } from '../../../../screens';




const Stack = createNativeStackNavigator();


function Index() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                component={SettingsScreen}
                name="SettingsScreen"
                options={{ headerShown: false }}
            />



        </Stack.Navigator>
    );
}

export default Index;
