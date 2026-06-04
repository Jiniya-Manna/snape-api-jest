import { CustomerLogoutResponseInterface } from "../../interface/customer/customerLogoutResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const logoutHeaders = (authToken: string) => {
  return {
    "Content-Type": "application/json; charset=UTF-8",
    authorization: authToken,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

const logoutPayload = {
  deviceMake: "motorola",
  deviceModel: "moto g45 5G",
  deviceOsVersion: "34",
  deviceTime: "1740646167651",
  ipAddress: "192.168.0.0",
  latitude: 0.0,
  longitude: 0.0,
};

export async function customerLogout(authToken: string) {
  const logoutResponse: CustomerLogoutResponseInterface = await apiClient.post(
    customerRoutes.logoutRoute,
    logoutPayload,
    {
      headers: logoutHeaders(authToken),
    }
  );

  return logoutResponse;
}
