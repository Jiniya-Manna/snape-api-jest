import { sendOTPResponseInterface } from "../../interface/driver/sendOTPRsponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const sendOTPPayload = (
  mobile: string,
  email: string,
  userName: string,
  triggeredBy: string
) => {
  return {
    countryCode: "+91",
    email,
    mobile,
    triggeredBy,
    type: 1,
    userName,
    verifyType: 2,
  };
};

const sendOTPHeaders = {
  "accept-encoding": "gzip",
  connection: "Keep-Alive",
  currencycode: "INR",
  currencysymbol: "$",
  host: new URL(testEnv.BASE_URL).hostname,
  language: "en",
  platform: 2,
  "user-agent": "okhttp/5.0.0-alpha.2",
};

export async function sendOTPDriver(
  mobile: string,
  email: string,
  userName: string,
  triggeredBy: string
) {
  const sendOTPResponse: sendOTPResponseInterface = await apiClient.post(
    driverRoutes.sendOTPRoute,
    sendOTPPayload(mobile, email, userName, triggeredBy),
    {
      headers: sendOTPHeaders,
    }
  );

  return sendOTPResponse;
}
