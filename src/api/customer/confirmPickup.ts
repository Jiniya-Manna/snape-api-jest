import { SpecialPickupResponseInterface } from "../../interface/ride/specialPickupRessponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const confirmPickupHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

const pickupPayload = {
  pickupLatitude: "22.5775603",
  pickupLongitude: "88.4313772",
};

export async function confirmPickup(customerAuthToken: string) {
  const pickupResponse: SpecialPickupResponseInterface = await apiClient.post(
    customerRoutes.confirmPickupRoute,
    pickupPayload,
    {
      headers: confirmPickupHeaders(customerAuthToken),
    }
  );

  return pickupResponse;
}
