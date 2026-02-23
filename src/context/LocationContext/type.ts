export interface ILocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  formattedAddress?: string;
  city?: string;
  state?: string;
  postalCode?: string;}

export interface EnrichedLocation  {
  formattedAddress?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  simulated?: boolean;
}

export interface WeatherDetails {
  description: string;
  temperature: string;
  isRaining: boolean;
}

export interface LocationContextProps {
  // checkLocationisEnabled: () => Promise<boolean>;
  getCurrentLocation: () => Promise<{
    location: EnrichedLocation;
    weather?: WeatherDetails;
  }>;
  previousLocation?: EnrichedLocation;
  handleSimulatedCurrentLocationChange: (
    latitude: number,
    longitude: number
  ) => void;
//   simulatedCurrentLocation:  | null;
  locationEnabled : boolean;
  resetSimulatedCurrentLocation: () => void;
  isSimulatingTheLocation: boolean;
  fetchLocationDetails: () => Promise<{
    location: ILocation;
  }>;

}

export interface LocationProviderProps {
  children: React.ReactNode;
}