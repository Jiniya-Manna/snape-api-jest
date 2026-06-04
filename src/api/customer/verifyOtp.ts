import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const verifyOtpPayload = (otpId: string) => {
  return {
    otpCode: "111111",
    otpId,
    verifyType: 2,
  };
};

const verifyOtpHeaders = (authToken: string) => {
  return {
    authorization: authToken,
    "accept-encoding": "gzip",
    connection: "Keep-Alive",
    currencycode: "USD",
    currencysymbol: "$",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    platform: 2,
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function verifyOtp(otpId: string, authToken: string) {
  const verifyOtpResponse = await apiClient.post(
    customerRoutes.verifyOtpRoute,
    verifyOtpPayload(otpId),
    {
      headers: verifyOtpHeaders(authToken),
    }
  );
  return verifyOtpResponse;
}
