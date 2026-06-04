import { ActiveRidesResponseInterface } from "../../interface/customer/activeRidesResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const activeRideHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

export async function activeRide(customerAuthToken: string) {
  const activeRideResponse: ActiveRidesResponseInterface = await apiClient.get(
    customerRoutes.activeRides,
    {
      headers: activeRideHeaders(customerAuthToken),
    }
  );
  return activeRideResponse;
}
