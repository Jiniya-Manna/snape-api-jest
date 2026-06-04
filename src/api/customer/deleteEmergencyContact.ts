import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const deleteEmergencyContactHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function deleteEmergencyContact(
  customerAuthToken: string,
  contactId: string
) {
  const deleteEmergencyContactResponse: { message: string } =
    await apiClient.delete(
      `${customerRoutes.emergencyContactRoute}?id=${contactId}`,
      { headers: deleteEmergencyContactHeaders(customerAuthToken) }
    );
  return deleteEmergencyContactResponse;
}
