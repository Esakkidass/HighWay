// /* eslint-disable prettier/prettier */
// import axios from 'axios';
// import { GEOCODING_API_KEY, OPENWEATHERMAP_API_KEY } from '../@types/weather';


// interface AddressComponents {
//     long_name: string;
//     types: string[];
// }

// interface Weather {
//     description: string;
//     temperature: string;
//     isRaining: boolean;
// }

// interface PlaceAndWeatherDetails {
//     formattedAddress: string;
//     state: string;
//     postalCode: string;
//     city: string;
//     weather: Weather;
// }

// const getPlaceNameAndWeather = async (latitude: number, longitude: number): Promise<PlaceAndWeatherDetails> => {

//     const geocodingUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GEOCODING_API_KEY}`;
//     const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHERMAP_API_KEY}&units=metric`;

//     try {
//         const [geocodingUrlResponse, weatherUrlResponse] = await Promise.all([
//             axios.get(geocodingUrl),
//             axios.get(weatherUrl),
//         ]);

//         if (geocodingUrlResponse.data.results.length > 0) {
//             const addressComponents: AddressComponents[] = geocodingUrlResponse.data.results[0].address_components;
//             const formattedAddress = geocodingUrlResponse.data.results[0].formatted_address;

//             let state = '';
//             let postalCode = '';
//             let city = '';

//             for (let component of addressComponents) {
//                 if (component.types.includes('administrative_area_level_1')) {
//                     state = component.long_name;
//                 }
//                 if (component.types.includes('postal_code')) {
//                     postalCode = component.long_name;
//                 }
//                 if (component.types.includes('locality')) {
//                     city = component.long_name;
//                 }
//             }

//             const weather = {
//                 description: weatherUrlResponse.data.weather[0].description,
//                 temperature: `${weatherUrlResponse.data.main.temp}°C`,
//                 isRaining: weatherUrlResponse.data.weather[0].main.toLowerCase().includes('rain'),
//             };

//             return {
//                 formattedAddress,
//                 state,
//                 postalCode,
//                 city,
//                 weather,
//             };
//         } else {
//             return {
//                 formattedAddress: 'Unknown Location',
//                 state: '',
//                 postalCode: '',
//                 city: '',
//                 weather: {
//                     description: 'N/A',
//                     temperature: 'N/A',
//                     isRaining: false,
//                 },
//             };
//         }
//     } catch (error) {
//         return {
//             formattedAddress: 'Error fetching location',
//             state: '',
//             postalCode: '',
//             city: '',
//             weather: {
//                 description: 'N/A',
//                 temperature: 'N/A',
//                 isRaining: false,
//             },
//         };
//     }
// };

// export default getPlaceNameAndWeather;
