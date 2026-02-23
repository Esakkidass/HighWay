/* eslint-disable prettier/prettier */
import AsyncStorage from '@react-native-async-storage/async-storage';
import config from '../../config';

export default async function drunkenDriveView(id?:string) {
 const uri = id
        ? `${config.api_url}/drunkenDriveView/${id}`
        : `${config.api_url}/drunkenDriveView`;
    console.log('uri > ', uri);
    const accessToken = await AsyncStorage.getItem('accessToken');

    return await fetch(uri, {
        headers: new Headers({
            'Content-Type': 'application/json',
            'Authorization': `${accessToken}`,
        }),
        method: 'GET',
    })
        .then(async res => {
            const resJson = await res.json();
            // console.log('parkedVehicleView API response:', resJson);
            return [res.status, resJson];
        })
        .then(res => {
            // console.log(res);
            return res;
        })
        .catch(err => {
            console.log(`Error in drunkenDriveView - ${err}`);
            return [500, { error: err }];
        });
}
