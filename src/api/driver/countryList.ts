import { CountryListResponse } from "../../interface/driver/countryListResponeInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const countryHeaders = {
  "accept-encoding": "gzip",
  connection: "Keep-Alive",
  currencycode: "INR",
  currencysymbol: "$",
  host: new URL(testEnv.BASE_URL).hostname,
  language: "en",
  platform: 2,
  "user-agent": "okhttp/5.0.0-alpha.2",
};

export async function countryList() {
  const countryCheckResponse: CountryListResponse = await apiClient.get(
    driverRoutes.countryRoute,
    {
      headers: countryHeaders,
    }
  );

  return countryCheckResponse;
}
