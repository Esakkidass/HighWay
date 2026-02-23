/* eslint-disable prettier/prettier */


export type EnvTypes = 'prod' | 'dev' | 'test' | 'local' | 'production';

export interface IConfigProps {
  env: EnvTypes;
  api_url: string;
  version: string;
}
