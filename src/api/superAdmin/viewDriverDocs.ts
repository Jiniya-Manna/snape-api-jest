import { ViewDriverDocsResponseInterface } from "../../interface/superAdmin/viewDriverDocsResponseInterface";
import { superAdminRoutes } from "../../routes/superAdminRoutes";
import { apiClient } from "../../utils/axios-client";

const viewDriverDetailsHeaders = (token: string) => {
  return {
    Authorization: token,
    language: "en",
    currencycode: "USD",
    platform: 3,
    currencysymbol: "$",
    lan: "en",
  };
};

export async function viewDriverDetails(adminToken: string, driverId: string) {
  const viewDriverDetailsResponse: ViewDriverDocsResponseInterface =
    await apiClient.get(superAdminRoutes.viewDriverDocsRoute(driverId), {
      headers: viewDriverDetailsHeaders(adminToken),
    });
  return viewDriverDetailsResponse;
}
