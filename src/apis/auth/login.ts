import config from '../../config';

interface LoginApiProps {
  username: string;
  password: string;
  version: string;
}

export default async function login(payload: LoginApiProps) {
  const uri = `${config.api_url}/login`;

  console.log('LOGIN API URL =>', uri);
  console.log('LOGIN PAYLOAD =>', payload); // ✅ IMPORTANT DEBUG

  try {
    const res = await fetch(uri, {
      headers: new Headers({
        'Content-Type': 'application/json',
      }),
      method: 'post',
      body: JSON.stringify(payload),
    });

    const resJson = await res.json();
    console.log('LOGIN RESPONSE =>', res.status, resJson);

    return [res.status, resJson] as [number, any];
  } catch (err) {
    console.log(`Error in login - ${err}`);
    return [500, { success: false, message: String(err) }] as [number, any];
  }
}
