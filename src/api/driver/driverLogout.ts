import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const driverLogoutHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

export async function driverLogout(authToken: string) {
  const driverSignOutResponse: { message: string } = await apiClient.post(
    driverRoutes.driverLogoutRoute,
    {
      ipAddress: "192.168.68.142",
      latitude: 22.5775519,
      longitude: 88.4314191,
    },
    {
      headers: driverLogoutHeaders(authToken),
    }
  );
  return driverSignOutResponse;
}
