import { GetOnlineVehiclesResponseInterface } from "../../interface/ride/getOnlineVehiclesResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const vehicleOnlineHeaders = (token: string) => {
  return {
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
    Authorization: token,
  };
};

export async function getAllOnlineVehicles(customerAuthToken: string) {
  const onlineVehicleResponse: GetOnlineVehiclesResponseInterface =
    await apiClient.get(customerRoutes.onlineVehiclesRoute, {
      headers: vehicleOnlineHeaders(customerAuthToken),
    });

  return onlineVehicleResponse;
}
