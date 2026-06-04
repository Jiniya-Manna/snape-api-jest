import { apiClient } from "../../utils/axios-client";
import { ConfigTokenResponseInterface } from "../../interface/customer/configTokenResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { testEnv } from "../../utils/test-env";

const configTokenHeaders = (token: string) => {
  return {
    authorization: token,
    "accept-encoding": "gzip",
    connection: "Keep-Alive",
    currencycode: "INR",
    currencysymbol: "4oK5",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    platform: 2,
    "user-agent": "okht tp/5.0.0-alpha.10",
  };
};

export async function configToken(authToken: string) {
  const tokenResponse: ConfigTokenResponseInterface = await apiClient.get(
    customerRoutes.configRoute,
    { headers: configTokenHeaders(authToken) }
  );

  return tokenResponse;
}
