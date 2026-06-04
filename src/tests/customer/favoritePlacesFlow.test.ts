import { customerLogin } from "../../utils/customer-login";
import { configToken } from "../../api/customer/configToken";
import { getFavoriteAddress } from "../../api/customer/getFavoriteAddress";
import { addFavoriteAddress } from "../../api/customer/addFavoriteAddress";
import { testEnv } from "../../utils/test-env";
import { editFavoriteAddress } from "../../api/customer/editFavoriteAddress";
import { deleteFavoriteAddress } from "../../api/customer/deleteFavoriteAddress";

describe("Favorite Places CRUD flow", () => {
  let customerAuthToken: string;
  let addressId: string;
  const addLine1 =
    "53, DN Block, Sector V, Bidhannagar, Kolkata, West Bengal 700091, India";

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

  // Get all the Saved Addresses
  test("Get all the Favorite Addresses as a [customer]", async () => {
    try {
      const getFavoriteAddressResponse = await getFavoriteAddress(
        customerAuthToken
      );
      expect(getFavoriteAddressResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Save a new Address
  test("Add a Favorite Address as a [customer]", async () => {
    try {
      const addFavoriteAddressResponse = await addFavoriteAddress(
        customerAuthToken,
        addLine1
      );
      expect(addFavoriteAddressResponse.message).toBe(
        "Address Updated Successfully."
      );
      addressId = addFavoriteAddressResponse.data.insertedIds[0];
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Get the newly saved address
  test("Get all the Favorite Address and check the added address is shown or not as a [customer]", async () => {
    try {
      const getFavoriteAddressResponse = await getFavoriteAddress(
        customerAuthToken
      );
      const addedAddress = getFavoriteAddressResponse.data.find(
        (address) => address._id === addressId
      );
      expect(addedAddress?.name).toBe(testEnv.CUSTOMER_NAME);
      expect(addedAddress?.addLine1).toBe(addLine1);
      expect(addedAddress?.cityId).toBe(testEnv.CITY_ID);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Edit the new Address
  test.skip("Edit the Favorite Address as a [customer]", async () => {
    try {
      const editFavoriteAddressResponse = await editFavoriteAddress(
        customerAuthToken,
        addLine1,
        addressId
      );
      console.log(editFavoriteAddressResponse);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Delete the favorite address a customer", async () => {
    try {
      const deleteFavoriteAddressResponse = await deleteFavoriteAddress(
        customerAuthToken,
        addressId
      );
      expect(deleteFavoriteAddressResponse.message).toBe(
        "Address Deleted Successfully."
      );
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
