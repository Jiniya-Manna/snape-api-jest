import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { formatDate } from "../../utils/format-date";

const guestSignInPayload = {
  appVersion: "29",
  browserName: "Chrome",
  browserVersion: "browserVersion",
  deviceId: "c1df21869aed74b4",
  deviceMake: "Xiaomi",
  deviceModel: "M2006C3MII",
  deviceOsVersion: "10",
  deviceTime: formatDate(),
  deviceType: 2,
  ipAddress: "192.168.1.5",
  latitude: "22.539927079809818",
  longitude: "88.33275944997492",
};

let guestSignInHeaders = {
  "Content-Type": "application/json; charset=UTF-8",
  Language: "en",
  Platform: 2,
  currencysymbol: "4oK5",
  currencycode: "INR",
};

export async function guestSignin() {
  const guestSignIn = await apiClient.post(
    customerRoutes.guestSigninRoute,
    guestSignInPayload,
    {
      headers: guestSignInHeaders,
    }
  );

  const customerAuthToken = guestSignIn.data.token.accessToken;

  return customerAuthToken;
}
