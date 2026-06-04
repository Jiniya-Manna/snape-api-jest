import { driverSignInApi } from "../api/driver/driverSignin";
import { VerifyOtpResponseInterface } from "../interface/driver/verifyOtpResponseInterface";
import { verifyOtp } from "./verifyOtp";

export async function driverSignin(mobile: string) {
  const driverSigninResponse = await driverSignInApi(mobile);

  const otpId = driverSigninResponse.data.otpId;

  const verifyOtpResponse: VerifyOtpResponseInterface = await verifyOtp(otpId, {
    language: "en",
    platform: 2,
    currencysymbol: "$",
    currencycode: "INR",
    "Content-Type": "application/json; charset=UTF-8",
  });

  return verifyOtpResponse;
}
