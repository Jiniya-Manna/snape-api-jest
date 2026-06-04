import { apiClient } from "../../utils/axios-client";
import { AcknowledgeRideResponseInterface } from "../../interface/ride/acknowledgeRideResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";

const driverAcknowledgePayload = (jobId: string) => {
  return { jobFor: 1, jobId };
};

const driverLocationHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

export async function jobAcknowledge(jobId: string, driverAuthToken: string) {
  const acknowledgeRideResponse: AcknowledgeRideResponseInterface =
    await apiClient.patch(
      driverRoutes.jobAcknowledgeRoute,
      driverAcknowledgePayload(jobId),
      {
        headers: driverLocationHeaders(driverAuthToken),
      }
    );
  return acknowledgeRideResponse;
}
