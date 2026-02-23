/* eslint-disable prettier/prettier */
import AsyncStorage from '@react-native-async-storage/async-storage';
import config from '../../config';
interface DrunkApiProps {
    geoLat?: string;
    geoLon?: string;
    direction?: number;
    sosid?: string;
    vType?: string;
    echallandetails? : string;
    vName?: string;
    vNumber?: string;
    vColor?: string;
    driverName?: string;
    dlNumber?: string;
    driverNumber?: string;
    vDestination?: string;
    actionTaken?: string;
    carImg?: string;
    driverImg?: string;

}
function jsonToFormData(json: Record<string, any>): FormData {
    const formData = new FormData();

    Object.entries(json).forEach(([key, value]) => {
        if (value === null || value === undefined) return;

        if (typeof value === 'string' && value.startsWith('file://')) {
            // Assuming it's an image path
            console.log("00000", key)
            console.log("00000", value)
            const fileName = value.split('/').pop() || 'image.jpg';
            const file = {
                uri: value,
                type: 'image/jpeg', // Or detect based on extension
                name: fileName,
            };
            console.log("file",file)
            formData.append(key, file as any);
        } else {
            formData.append(key, String(value));
        }
    });

    return formData;
}




export default async function overSpeedCatcherAdd(value : FormData) {

    const uri = `${config.api_url}/overSpeedCatcherAdd`;
    console.log('eri > ', uri);
    const accessToken = await AsyncStorage.getItem('accessToken');
    // const payload = {
    //     vNumber, driverName, driverNumber, dlNumber,
    //     vDestination, echallandetails, carImg, driverImg, geoLat, geoLon,
    //     actionTaken, direction, vColor, vName, vType,
    // };

    // const formData = jsonToFormData(payload);
   
    // console.log("formData",formData)

    console.log("object",value)
    return await fetch(uri, {
        headers: new Headers({
            'Authorization': `${accessToken}`,
        }),
        method: 'post',
        body: value,
    })
        .then(async res => {
            // await res.text().then((text) => {
            //     console.error(`Error response: ${text}`);
            //     throw new Error(`API error: ${res.status}`);
            // });
            const resJson = await res.json();
            return [res.status, resJson];
        })
        .then(res => {
            console.log(res);
            return res;
        })
        .catch(err => {
            console.log(`Error in overSpeedCatcherAdd - ${err}`);
            return [500, { error: err }];
        });
}
