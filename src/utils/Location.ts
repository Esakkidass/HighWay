import axios from 'axios';

const GEOCODING_API_KEY = 'AIzaSyC00laB3YlQaU9BH-HqVUDwWnvklx2S7eU';

const getPlaceName = async (latitude: any, longitude: any) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GEOCODING_API_KEY}`;
    try {
        const response = await axios.get(url);
        if (response.data.results.length > 0) {
            const addressComponents = response.data.results[0].address_components;
            const formattedAddress = response.data.results[0].formatted_address;

            let state = '';
            let postalCode = '';
            let city = '';

            for (let component of addressComponents) {
                if (component.types.includes('administrative_area_level_1')) {
                    state = component.long_name;
                }
                if (component.types.includes('postal_code')) {
                    postalCode = component.long_name;
                }
                if (component.types.includes('locality')) {
                    city = component.long_name;
                }
            }

            return {
                formattedAddress,
                state,
                postalCode,
                city,
            };
        } else {
            return {
                formattedAddress: 'Unknown Location',
                state: '',
                postalCode: '',
                city: '',
            };
        }
    } catch (error) {
        console.error(error);
        return {
            formattedAddress: 'Error fetching location',
            state: '',
            postalCode: '',
            city: '',
        };
    }
};

export default getPlaceName;