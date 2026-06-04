import { CustomerSigninResponseInterface } from "../../interface/customer/customerSigninResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const userSignInPayload = (mobile: string) => {
  return {
    appVersion: "5.6.1",
    browserName: "Chrome",
    city: "Kolkata",
    country: "India",
    countryCode: "+91",
    deviceId: "9d7495cf3300e364",
    deviceMake: "Xiaomi",
    deviceModel: "M2006C3MII",
    deviceOsVersion: "10",
    deviceType: 2,
    ipAddress: "192.168.1.4",
    latitude: "0.0",
    loginType: 1,
    longitude: "0.0",
    mobile: mobile,
    password: "",
    state: "West Bengal",
    verifyType: 2,
  };
};

const userSignInHeaders = (token: string) => {
  return {
    Language: "en",
    Platform: 2,
    currencysymbol: "4oK5",
    currencycode: "INR",
    Authorization: `${token}`,
  };
};

export async function customerSignin(authToken: string, mobile: string) {
  const customerSigninResponse: CustomerSigninResponseInterface =
    await apiClient.post(
      customerRoutes.customerSigninRoute,
      userSignInPayload(mobile),
      {
        headers: userSignInHeaders(authToken),
      }
    );
  return customerSigninResponse;
}
