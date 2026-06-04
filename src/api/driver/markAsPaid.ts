import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const markAsPaidHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

const markAsPaidPayload = (jobId: string) => {
  return { bookingId: jobId };
};

export async function markAsPaid(driverAuthToken: string, jobId: string) {
  const markAsPaidResponse: { message: string } = await apiClient.post(
    driverRoutes.markAsPaidRoute,
    markAsPaidPayload(jobId),
    { headers: markAsPaidHeaders(driverAuthToken) }
  );
  return markAsPaidResponse;
}
