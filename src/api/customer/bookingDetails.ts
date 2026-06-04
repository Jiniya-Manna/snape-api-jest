import { BookingDetailsResponseInterface } from "../../interface/customer/bookingDetailsResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

export async function bookingDetails(customerAuthToken: string, jobId: string) {
  const bookingDetailsResponse: BookingDetailsResponseInterface =
    await apiClient.get(customerRoutes.bookingDetailsRoute(jobId), {
      headers: {
        authorization: customerAuthToken,
        language: "en",
      },
    });
  return bookingDetailsResponse;
}
