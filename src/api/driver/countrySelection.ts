import { CountrySelectionResponseInterface } from "../../interface/driver/countrySelectionResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const countrySelectionHeaders = {
  "accept-encoding": "gzip",
  connection: "Keep-Alive",
  currencycode: "INR",
  currencysymbol: "$",
  host: new URL(testEnv.BASE_URL).hostname,
  language: "en",
  platform: 2,
  "user-agent": "okhttp/5.0.0-alpha.2",
};

export async function countrySelection(countryId: string) {
  const countrySelectionResponse: CountrySelectionResponseInterface =
    await apiClient.get(driverRoutes.countSelectionRoute(countryId), {
      headers: countrySelectionHeaders,
    });
  return countrySelectionResponse;
}
