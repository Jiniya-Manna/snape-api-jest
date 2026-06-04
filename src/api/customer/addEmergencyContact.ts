import { AddEmergencyContactResponseInterface } from "../../interface/customer/addEmergencyContactResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const addEmergencyContactPayload = (
  contactName: string,
  contactNumber: string
) => {
  return {
    contactImage: "",
    contactName,
    contactNumber,
  };
};

const addEmergencyContactHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alisve",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function addEmergencyContact(
  customerAuthToken: string,
  contactName: string,
  contactNumber: string
) {
  const addEmergencyContactResponse: AddEmergencyContactResponseInterface =
    await apiClient.post(
      customerRoutes.emergencyContactRoute,
      addEmergencyContactPayload(contactName, contactNumber),
      { headers: addEmergencyContactHeaders(customerAuthToken) }
    );

  return addEmergencyContactResponse;
}
