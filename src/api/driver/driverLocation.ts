import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const driverLocationHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

const driverLocationPayload = {
  appVersion: "2.4.8",
  averageSpeed: 1.0290610790252686,
  averageSpeedUnit: "meters/second",
  batteryLevel: 100.0,
  cityId: testEnv.CITY_ID,
  dcStoreId: "",
  deviceMake: "Xiaomi",
  deviceModel: "M2101K7BI",
  deviceOsVersion: "13",
  deviceType: 2,
  distanceTravelled: 0.0,
  eta: 0,
  gpsMode: "on",
  gpsStatus: "High Accuracy",
  inBackground: false,
  inBooking: false,
  jobFor: 0,
  jobId: "",
  jobStatus: 0,
  latitude: 22.5774532,
  locationHeading: -119.16661071777344,
  longitude: 88.4314283,
  networkBandwidth: "14",
  networkMode: "4G",
  storeId: testEnv.STORE_ID,
  zoneId: "",
};

export async function driverLocation(driverAuthToken: string) {
  const checkDriverLocation: { message: string } = await apiClient.patch(
    driverRoutes.driverLocationRoute,
    driverLocationPayload,
    { headers: driverLocationHeaders(driverAuthToken) }
  );
  return checkDriverLocation;
}
