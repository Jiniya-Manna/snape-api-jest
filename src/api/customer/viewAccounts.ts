import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const viewAccountsHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

export async function viewAccounts(authToken: string) {
  const viewAccounts: { message: string; data: [] } = await apiClient.get(
    customerRoutes.viewAccountsRoute,
    { headers: viewAccountsHeaders(authToken) }
  );
  return viewAccounts;
}
