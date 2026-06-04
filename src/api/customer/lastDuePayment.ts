import { LastDuePaymentResponseInterface } from "../../interface/ride/lastDuePaymentResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const lastDuePayHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

export async function lastDuePayment(customerAuthToken: string) {
  const lastDuePayResponse: LastDuePaymentResponseInterface =
    await apiClient.get(customerRoutes.lastDuePaymentRoute, {
      headers: lastDuePayHeaders(customerAuthToken),
    });

  return lastDuePayResponse;
}
