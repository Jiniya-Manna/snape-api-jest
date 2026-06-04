import { JobPendingResponseInterface } from "../../interface/driver/jobPendingResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const jobPendingHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alive",
    currencycode: "INR",
    currencysymbol: "4oK5",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    platform: 2,
    "user-agent": "okhttp/5.0.0-alpha.2",
  };
};

export async function jobPending(driverAuthToken: string) {
  const jobPendingResponse: JobPendingResponseInterface = await apiClient.get(
    driverRoutes.jobPendingRoute,
    {
      headers: jobPendingHeaders(driverAuthToken),
    }
  );
  return jobPendingResponse;
}
