import { ScanQRResponseInterface } from "../../interface/driver/scanQRResponseInerface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const onlineHeaders = (token: string) => {
  return {
    Authorization: `${token}`,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
    "accept-encoding": "gzip",
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    "user-agent": "okhttp/5.0.0-alpha.2",
  };
};

const onlinePayload = (vehicleId: string) => {
  return {
    deviceType: "2",
    appVersion: testEnv.APP_VERSION,
    latitude: "22.5775375",
    vehicleId,
    storeId: testEnv.STORE_ID,
    longitude: "88.4314224",
  };
};

export async function scanQRForVehicle(
  driverAuthToken: string,
  vehicleId: string
) {
  const scanResponse: ScanQRResponseInterface = await apiClient.post(
    driverRoutes.scanQRRoute,
    onlinePayload(vehicleId),
    { headers: onlineHeaders(driverAuthToken) }
  );

  return scanResponse;
}
