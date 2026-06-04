import { RatableAttributeResponseInterface } from "../../interface/customer/ratableAttributeReponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const ratableAttributeHeader = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

export async function ratableAttribute(
  customerAuthToken: string,
  jobId: string
) {
  const ratableAttributeResponse: RatableAttributeResponseInterface =
    await apiClient.get(customerRoutes.ratableAttributes(jobId), {
      headers: ratableAttributeHeader(customerAuthToken),
    });

  return ratableAttributeResponse;
}
