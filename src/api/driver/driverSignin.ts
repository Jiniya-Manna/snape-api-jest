import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const driverSignInPayload = (mobile: string) => {
  return {
    appVersion: testEnv.APP_VERSION,
    batteryLevel: -1.0,
    countryCode: "+91",
    deviceId: "913eaa4ef885712f",
    deviceMake: "motorola",
    deviceModel: "moto g45 5G",
    deviceOsVersion: "14",
    deviceTime: "2025-02-27 14:09:37",
    deviceType: 2,
    email: "",
    gpsMode: "on",
    gpsStatus: "High Accuracy",
    ipAddress: "192.168.68.142",
    latitude: "22.5775519",
    locationHeading: 0.0,
    longitude: "88.4314191",
    mobile,
    networkBandwidth: "4",
    networkMode: "WIFI",
    password: "",
    verifyType: 2,
  };
};

const driverSignInHeaders = {
  language: "en",
  platform: 2,
  currencysymbol: "$",
  currencycode: "INR",
  "Content-Type": "application/json; charset=UTF-8",
};

export async function driverSignInApi(mobile: string) {
  const driverSigninResponse = await apiClient.post(
    driverRoutes.driverSigninRoute,
    driverSignInPayload(mobile),
    {
      headers: driverSignInHeaders,
    }
  );
  return driverSigninResponse;
}
