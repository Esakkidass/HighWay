import { EnvTypes, IConfigProps } from '../@types';

const ENV: EnvTypes = 'prod';

const $: IConfigProps[] = [
  {
    env: 'prod',
    // api_url: 'https://dev.vividtranstech.in/tnrsapp/public',
    api_url: 'https://tnrsa.tn.gov.in/tnrsapp/public',
    version: '1.0.0',
  },
];

const config = { ...($.find(e => e.env === ENV) as IConfigProps) };

export default config;
