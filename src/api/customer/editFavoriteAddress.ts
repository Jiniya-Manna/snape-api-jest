import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const editFavAddressPayload = (addLine1: string, addressId: string) => {
  return {
    addLine1,
    addressId,
    city: "Kolkata",
    latitude: "22.577486094949855",
    longitude: "88.4314639493823",
  };
};

const editFavAddressHeaders = (token: string) => {
  return {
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

export async function editFavoriteAddress(
  customerAuthToken: string,
  addLine1: string,
  addressId: string
) {
  const payload = editFavAddressPayload(addLine1, addressId);

  console.log({ payload });

  const editFavAddressResponse = await apiClient.post(
    customerRoutes.addFavAddressRoute,
    payload,
    { headers: editFavAddressHeaders(customerAuthToken) }
  );
  return editFavAddressResponse;
}
