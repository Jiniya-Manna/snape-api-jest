import { AddFavAddressResponseInterface } from "../../interface/customer/addFavAddressResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const addFavAddressPayload = (addLine1: string) => {
  return {
    addLine1,
    receiverAge: 0,
    city: "Kolkata",
    country: "India",
    deliveryAddressFee: 0.0,
    deliveryAddressNote: "",
    default: true,

    landmark: "",
    latitude: "22.577486094949855",
    locality: "West Bengal",
    longitude: "88.4314639493823",
    mobileNumber: "",
    mobileNumberCode: "+91",
    name: "Zenia Banerjee",
    pincode: "700091",
    placeId: "",
    state: "",
    tagged: 1,
    taggedAs: "Home",
  };
};

const addFavAddressHeaders = (token: string) => {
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

export async function addFavoriteAddress(
  customerAuthToken: string,
  addLine1: string
) {
  const addFavAddressResponse: AddFavAddressResponseInterface =
    await apiClient.post(
      customerRoutes.addFavAddressRoute,
      addFavAddressPayload(addLine1),
      { headers: addFavAddressHeaders(customerAuthToken) }
    );
  return addFavAddressResponse;
}
