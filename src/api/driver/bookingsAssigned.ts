import { BookingsAssignedResponseInterface } from "../../interface/driver/bookingAssignedResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const driverOfflineHeaders = (authToken: string) => {
  return { authorization: authToken, language: "en", platform: 2 };
};

export async function bookingsAssigned(authToken: string) {
  const bookingsAssignedResponse: BookingsAssignedResponseInterface =
    await apiClient.get(driverRoutes.bookingsAssignedRoute, {
      headers: driverOfflineHeaders(authToken),
    });
  return bookingsAssignedResponse;
}
