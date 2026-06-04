interface Data {
  otpId: string;
  otpExpiryTime: number;
}
export interface CustomerSigninResponseInterface {
  message: string;
  data: Data;
}
