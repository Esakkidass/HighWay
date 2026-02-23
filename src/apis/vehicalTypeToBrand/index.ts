/* eslint-disable prettier/prettier */
import AsyncStorage from '@react-native-async-storage/async-storage';
import config from '../../config';

export default async function vehicalTypeToBrand(id:any) {
    const uri = `${config.api_url}/vehicleTypeToBrand?id=${id}`;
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
            console.log(`Error in vclTypeView - ${err}`);
            return [500, { error: err }];
        });
}
