import { LoginResponseInterface } from "../../interface/superAdmin/superAdminLoginResponseInteface";
import { superAdminRoutes } from "../../routes/superAdminRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const loginHeaders = {
  language: "en",
  platform: 3,
  currencysymbol: "$",
  currencycode: "USD",
  lan: "en",
};

const loginPayload = {
  email: testEnv.SUPER_ADMIN_EMAIL,
  password: testEnv.SUPER_ADMIN_PASSWORD,
};

export async function superAdminLogin() {
  const superAdminLoginResponse: LoginResponseInterface = await apiClient.post(
    superAdminRoutes.loginRoute,
    loginPayload,
    { headers: loginHeaders }
  );
  return superAdminLoginResponse;
}
