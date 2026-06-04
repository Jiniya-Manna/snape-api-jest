import { ViewEmergencyContactResponseInterface } from "../../interface/customer/viewEmergencyContactResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const viewEmergencyContactHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function viewEmergencyContact(customerAuthToken: string) {
  const viewEmergencyContactResponse: ViewEmergencyContactResponseInterface =
    await apiClient.get(customerRoutes.emergencyContactRoute, {
      headers: viewEmergencyContactHeaders(customerAuthToken),
    });

  return viewEmergencyContactResponse;
}
