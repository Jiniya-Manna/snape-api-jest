import { OdrdTokenResponseInterface } from "../../interface/customer/odrdTokenResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const odrdTokenHeaders = {
  language: "en",
  platform: 2,
};

export async function odrdToken() {
  const odrdTokenResponse: OdrdTokenResponseInterface = await apiClient.get(
    customerRoutes.odrdTokenRoute,
    {
      headers: odrdTokenHeaders,
    }
  );
  return odrdTokenResponse;
}
