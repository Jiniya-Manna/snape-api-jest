import { customerRoutes } from "../routes/customerRoutes";
import { apiClient } from "./axios-client";

export async function verifyOtp(
  otpId: string,
  driverSignInHeaders: {
    language: string;
    platform: number;
    currencysymbol: string;
    currencycode: string;
    "Content-Type": string;
    Authorization?: string;
  }
) {
  let verifyOtpPayload = { otpCode: "111111", otpId, verifyType: 2 };

  return await apiClient.post(customerRoutes.verifyOtpRoute, verifyOtpPayload, {
    headers: driverSignInHeaders,
  });
}
