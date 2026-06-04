import { GetFavAddressResponseInterface } from "../../interface/customer/getFavAddressResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const getFavoriteAddressHeaders = (customerAuthToken: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: customerAuthToken,
    connection: "Keep-Alive",
    currencycode: "INR",
    currencysymbol: "4oK5",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    platform: 2,
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function getFavoriteAddress(customerAuthToken: string) {
  const favoriteAddressResponse: GetFavAddressResponseInterface =
    await apiClient.get(customerRoutes.getFavAddressesRoute, {
      headers: getFavoriteAddressHeaders(customerAuthToken),
    });
  return favoriteAddressResponse;
}
