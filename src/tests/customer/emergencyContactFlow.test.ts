import { customerLogin } from "../../utils/customer-login";
import { configToken } from "../../api/customer/configToken";
import { faker } from "@faker-js/faker/.";
import { addEmergencyContact } from "../../api/customer/addEmergencyContact";
import { viewEmergencyContact } from "../../api/customer/viewEmergencyContact";
import { updateEmergencyContact } from "../../api/customer/updateEmergencyContactStatus";
import { deleteEmergencyContact } from "../../api/customer/deleteEmergencyContact";

describe("Emergency Contact Flow", () => {
  let customerAuthToken: string;
  const contactName = `automation-${faker.person.firstName()}`;
  const contactNumber = faker.phone.number().split("-").join("");
  let contactId: string;

  // Sign In as a customer
  test("Sign In as a [customer]", async () => {
    customerAuthToken = await customerLogin();
    expect(customerAuthToken).not.toBe(null);
  });

  // Get the config authorization token
  test("Get config auth token", async () => {
    const configTokenResponse = await configToken(customerAuthToken);
    expect(configTokenResponse.message).toBe("Success.");
    customerAuthToken = configTokenResponse.data.token.accessToken;
  });

  // Add an emergency contact
  test("Add emergency Contact as a [customer]", async () => {
    try {
      const addEmergencyContactResponse = await addEmergencyContact(
        customerAuthToken,
        contactName,
        contactNumber
      );
      contactId = addEmergencyContactResponse.data.id;

      expect(contactId).not.toBe(null);
      expect(addEmergencyContactResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // View the emergency contact that has been added by the customer
  test("View the emergency contact that has been added by the [customer]", async () => {
    try {
      const viewEmergencyContactResponse = await viewEmergencyContact(
        customerAuthToken
      );
      expect(viewEmergencyContactResponse.message).toBe("Success.");
      const addedContact = viewEmergencyContactResponse.data.find(
        (contact) => contact._id === contactId
      );
      expect(addedContact?._id).toBe(contactId);
      expect(addedContact?.contactName).toBe(contactName);
      expect(addedContact?.contactNumber).toBe(contactNumber);
      expect(addedContact?.status).toBe(0);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Update the status of the newly added emergency contact
  test("Update the status of the newly added emergency contact", async () => {
    try {
      const updateEmergencyContactResponse = await updateEmergencyContact(
        customerAuthToken,
        contactId
      );
      expect(updateEmergencyContactResponse.message).toBe("Success.");
      expect(updateEmergencyContactResponse.data).toBe(true);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // View the emergency contact status whether it has been updated or not
  test("View the emergency contact status whether it has been updated or not by the [customer]", async () => {
    try {
      const viewEmergencyContactResponse = await viewEmergencyContact(
        customerAuthToken
      );
      expect(viewEmergencyContactResponse.message).toBe("Success.");
      const addedContact = viewEmergencyContactResponse.data.find(
        (contact) => contact._id === contactId
      );
      expect(addedContact?._id).toBe(contactId);
      expect(addedContact?.contactName).toBe(contactName);
      expect(addedContact?.contactNumber).toBe(contactNumber);
      expect(addedContact?.status).toBe(1);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Delete the emergency contact as a [customer]", async () => {
    try {
      const deleteEmergencyContactResponse = await deleteEmergencyContact(
        customerAuthToken,
        contactId
      );
      expect(deleteEmergencyContactResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // View the emergency contact does not exist
  test("View the emergency contact does not exist by the [customer]", async () => {
    try {
      const viewEmergencyContactResponse = await viewEmergencyContact(
        customerAuthToken
      );
      expect(viewEmergencyContactResponse.message).toBe("Success.");
      const addedContact = viewEmergencyContactResponse.data.find(
        (contact) => contact._id === contactId
      );
      expect(addedContact).toBe(undefined);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
