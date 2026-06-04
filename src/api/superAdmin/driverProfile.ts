import { superAdminRoutes } from "../../routes/superAdminRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const driverProfileHeaders = (token: string) => {
  return {
    Authorization: token,
    language: "en",
    platform: 3,
    currencysymbol: "$",
    currencycode: "USD",
    lan: "en",
  };
};

const driverProfilePayload = (driverId: string) => {
  return {
    driverId,
    status: 2,
    planID: testEnv.PLAN_ID,
    planName: testEnv.PLAN_NAME,
    storeId: testEnv.STORE_ID,
    storeName: testEnv.STORE_NAME,
    supportedDeliveryType: 0,
    payoutType: 1,
    shiftPreference: 9,
    shiftDayPreference: 1,
  };
};

export async function driverProfile(adminToken: string, driverId: string) {
  const driverProfileResponse: { message: string } = await apiClient.patch(
    superAdminRoutes.driverProfileRoute,
    driverProfilePayload(driverId),
    { headers: driverProfileHeaders(adminToken) }
  );
  return driverProfileResponse;
}
