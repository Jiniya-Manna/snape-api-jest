import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const emailValidatePayload = (email: string) => {
  return {
    countryCode: "",
    email,
    mobile: "",
    verifyType: 1,
  };
};

const emailValidateHeaders = {
  "accept-encoding": "gzip",
  connection: "Keep-Alive",
  currencycode: "INR",
  currencysymbol: "$",
  host: new URL(testEnv.BASE_URL).hostname,
  language: "en",
  platform: 2,
  "user-agent": "okhttp/5.0.0-alpha.2",
};

export async function emailPhoneValidateDriver(email: string) {
  const emailValidateResponse: { message: string } = await apiClient.post(
    driverRoutes.emailValidate,
    emailValidatePayload(email),
    { headers: emailValidateHeaders }
  );
  return emailValidateResponse;
}
