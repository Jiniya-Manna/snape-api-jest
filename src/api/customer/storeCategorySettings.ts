import { StoreCategoryResponseInterface } from "../../interface/customer/storeCategorySettingsResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const storeCategorySettingsHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

export async function storeCategorySettings(authToken: string) {
  const storeCategorySettings: StoreCategoryResponseInterface =
    await apiClient.get(customerRoutes.storeCategoryRoute, {
      headers: storeCategorySettingsHeaders(authToken),
    });

  return storeCategorySettings;
}
