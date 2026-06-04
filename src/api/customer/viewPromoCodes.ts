import { ViewPromoCodeResponseInterface } from "../../interface/customer/viewPromoCodesResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const viewPromoCodeHeaders = (customerAuthToken: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: customerAuthToken,
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function viewPromoCodes(
  customerAuthToken: string,
  categoryId: string
) {
  const viewPromoCodesResponse: ViewPromoCodeResponseInterface =
    await apiClient.get(
      customerRoutes.viewPromoCodesRoutes(
        testEnv.CUSTOMER_ID,
        testEnv.CITY_ID,
        testEnv.COUNTRY_ID,
        categoryId
      ),
      { headers: viewPromoCodeHeaders(customerAuthToken) }
    );
  return viewPromoCodesResponse;
}
