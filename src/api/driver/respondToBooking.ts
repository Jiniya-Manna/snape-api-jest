import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const respondToBookingHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

const respondToBookingPayload = (jobId: string) => {
  return {
    jobFor: 1,
    jobId,
    latitude: 22.5777247,
    longitude: 88.4315102,
    status: 2,
  };
};

export async function respondToBooking(driverAuthToken: string, jobId: string) {
  const respondToBookingResponse: { message: string } = await apiClient.patch(
    driverRoutes.jobRespondRoute,
    respondToBookingPayload(jobId),
    { headers: respondToBookingHeaders(driverAuthToken) }
  );

  return respondToBookingResponse;
}
