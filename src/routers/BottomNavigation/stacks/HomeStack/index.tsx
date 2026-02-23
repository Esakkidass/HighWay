/* eslint-disable prettier/prettier */


import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
// import { colors } from '../../../../styles';
import { ParkVehicleAllView, BeltViolationView, CatcherPage, CattleCrossing, DriverSleepingView, DrunkenDrivingView, HomeScreen, IncidentReportView, OverSpeedingView, ParkedVehiclesView, SingleJumbingView, UnderageDriving, WrongWayView } from '../../../../screens';



const Stack = createNativeStackNavigator();


function Index() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                component={HomeScreen}
                name="HomeScreen"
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
                component={DriverSleepingView}
                name="DriverSleepingView"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                component={ParkVehicleAllView}
                name="ParkVehicleAllView"
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}

export default Index;
