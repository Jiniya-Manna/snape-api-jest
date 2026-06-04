interface Data {
  otpId: string;
  otpExpiryTime: number;
}
export interface sendOTPResponseInterface {
  message: string;
  data: Data;
}
