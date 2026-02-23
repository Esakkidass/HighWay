import React, { useState, createContext, useEffect } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';
import { ILocation, LocationContextProps, LocationProviderProps } from './type';
import { ICordinates } from '../../@types/geoJson';
import { checkIfLocationEnabled } from '../../permissions/location';
import { GeoPosition } from 'react-native-geolocation-service';

export const LocationContext = createContext<LocationContextProps>({} as LocationContextProps);

const initSimulatedLocationData: ICordinates = {
    latitude: 0,
    longitude: 0,
    accuracy: 0,
};

export const LocationProvider = ({ children }: LocationProviderProps) => {
    const [isSimulatingTheLocation, setIsSimulatingTheLocation] = useState(false);
    const [simulatedCurrentLocation, setSimulatedCurrentLocation] = useState<ICordinates>(initSimulatedLocationData);
    const [locationEnabled, setLocationEnabled] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        const checkLocation = async () => {
            const isEnabled = await checkIfLocationEnabled();
            if (isEnabled) {
                setLocationEnabled(true);
                if (interval) { clearInterval(interval); }
            }
        };

        interval = setInterval(checkLocation, 2000);
        checkLocation();

        return () => clearInterval(interval);
    }, []);


    const handleSimulatedCurrentLocationChange = async (latitude: number, longitude: number) => {
        setIsSimulatingTheLocation(true);
        setSimulatedCurrentLocation({ latitude, longitude, accuracy: 0 });
    };

    const resetSimulatedCurrentLocation = async () => {
        setSimulatedCurrentLocation(initSimulatedLocationData);
        setIsSimulatingTheLocation(false);
    };

    const getCurrentLocation = async (): Promise<{ location: ICordinates; weather?: any }> => {

        if (isSimulatingTheLocation) {
            const loc = { ...simulatedCurrentLocation, simulated: true };
            const enrichedLocation = { ...loc };
            return { location: enrichedLocation };
        }
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
            );
            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                throw new Error('Location permission denied');
            }
        }

        const position = await new Promise<GeoPosition>((resolve, reject) => {
            Geolocation.getCurrentPosition(
                (pos) => resolve(pos),
                (err) => {
                    console.error('Geolocation error:', err);
                    reject(err);
                },
                {
                    enableHighAccuracy: false,
                    // timeout: 30000,
                    maximumAge: 10000,
                }
            );
        });
        const { latitude, longitude, accuracy } = position.coords;
        const loc = { latitude, longitude, accuracy };
        return { location: loc };
    };

    const fetchLocationDetails = async (): Promise<{ location: ILocation }> => {
        try {
            const { location } = await getCurrentLocation();
            return { location };
        } catch (error) {
            console.error('Error fetching location:', error);
            return { location: null };
        }
    };

    const value: LocationContextProps = {
        getCurrentLocation,
        handleSimulatedCurrentLocationChange,
        resetSimulatedCurrentLocation,
        simulatedCurrentLocation,
        isSimulatingTheLocation,
        fetchLocationDetails,
        locationEnabled,
    };

    return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};
