import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const updateEmergencyContactStatusPayload = (id: string) => {
  return {
    id,
    status: 1,
  };
};

const updateEmergencyContactStatusHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function updateEmergencyContact(
  customerAuthToken: string,
  contactId: string
) {
  const updateEmergencyContactStatus: { message: string; data: string } =
    await apiClient.patch(
      customerRoutes.updateEmergencyContactStatusRoute,
      updateEmergencyContactStatusPayload(contactId),
      { headers: updateEmergencyContactStatusHeaders(customerAuthToken) }
    );
  return updateEmergencyContactStatus;
}
