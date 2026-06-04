import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const deleteFavAddressHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alive",
    currencycode: "INR",
    currencysymbol: "4oK5",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    platform: 2,
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function deleteFavoriteAddress(
  customerAuthToken: string,
  addressId: string
) {
  const deleteFavAddressResponse: { message: string } = await apiClient.delete(
    customerRoutes.deleteAddressRoute(addressId),
    { headers: deleteFavAddressHeaders(customerAuthToken) }
  );
  return deleteFavAddressResponse;
}
