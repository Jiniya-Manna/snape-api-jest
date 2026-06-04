interface Data {}
interface Data2 {
  otpId: string;
  otpExpiryTime: number;
  data: Data;
}
interface Data3 {
  otpId: string;
  otpExpiryTime: number;
  data: Data2;
}
export interface SendOtpResponseInterface {
  message: string;
  data: Data3;
}
