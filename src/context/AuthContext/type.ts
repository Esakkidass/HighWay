export interface IAppStatusProps {
  isAuthenticated: boolean;
  isAuthenticating: boolean;
}
export type IHandleAppStatusFunction = <T extends keyof IAppStatusProps>(
  key: T,
  value: IAppStatusProps[T],
) => void;

export interface IUserDataProps {
  email: string;
  designation: string;
  blockName: string;
  distName: string;
  role?: string;
  name: string;
  phone: string;
  firstName?: string;
  profilePic? : string;
  userId?: string;
  osuId?: string;
  userType?:string;
  bgcolor?:string;
  fgcolor?:string;
  type?: string;
  mathiExpo?:{
    username:string;
    password: string;
  }
}

export interface IGatewayAppUserDataProps { }

export type IHandleUserDataFunction = <T extends keyof IUserDataProps, >(
  key: T,
  value: IUserDataProps[T],
) => void;

export type IHandleLoginFunction = (username: string, password: string) => void;
export type IHandleSignupFunction = (firstName: string, password: string, phoneNumber: string) => void;
export type IHandleLogoutFunction = () => void;
export type IHandleCheckUserFunction = () => void;
export type IDisableAccountFunction = ( username?: string,password?:string) => void;
export interface ITempStateProps {
  signUpData: {
    phoneNumber: string, firstName: string, lastName: string, password: string,
  }
}

export interface AuthContextProps {
  isAuthenticated: boolean;
  isAuthenticating: boolean;
  handleAppStatus: IHandleAppStatusFunction;
  handleUserData: IHandleUserDataFunction;
  userData: IUserDataProps;
  login: IHandleLoginFunction;
  loginIMS: IHandleLoginFunction;
  signUp: IHandleSignupFunction;
  logout: IHandleLogoutFunction;
  checkUser: IHandleCheckUserFunction;
  loginLMS: IHandleLoginFunction;
  setSignUpData: (e: ITempStateProps['signUpData']) => void,
  tempAuthState: ITempStateProps,
  disableAccount: IDisableAccountFunction;
}
export interface AuthProviderProps {
  children: React.ReactNode;
}
