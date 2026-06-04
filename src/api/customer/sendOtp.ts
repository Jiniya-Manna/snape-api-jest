import { SendOtpResponseInterface } from "../../interface/customer/sendOtpResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const sendOtpPayload = (phone: string) => {
  return {
    countryCode: "+91",
    mobile: `${phone}`,
    triggeredBy: "Customer Signup Verification Code",
    type: 1,
    userName:
      "androidx.appcompat.widget.AppCompatEditText{e6eb5a3 VFED..CL. ........ 0,104-485,236 #7f0a02c8 app:id/etFirstName aid=1073741852} androidx.appcompat.widget.AppCompatEditText{f8d30a0 VFED..CL. ........ 513,104-998,236 #7f0a02d0 app:id/etLastName aid=1073741853}",
    verifyType: 2,
  };
};

const sendOtpHeaders = (authToken: string) => {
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

export async function sendOtp(phone: string, authToken: string) {
  const sendOtpResponse: SendOtpResponseInterface = await apiClient.post(
    customerRoutes.sendOtpRoute,
    sendOtpPayload(phone),
    {
      headers: sendOtpHeaders(authToken),
    }
  );

  return sendOtpResponse;
}
