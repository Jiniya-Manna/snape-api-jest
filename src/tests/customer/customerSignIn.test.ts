import { configToken } from "../../api/customer/configToken";
import { customerLogout } from "../../api/customer/customerLogout";
import { customerSignin } from "../../api/customer/customerSignin";
import { guestSignin } from "../../api/customer/guestSignin";
import { testEnv } from "../../utils/test-env";
import { verifyOtp } from "../../utils/verifyOtp";

describe("Customer Login and Logout flow", () => {
  let authToken: string;
  let otpId: string;

  test("Guest Sign In", async () => {
    authToken = await guestSignin();
    expect(authToken).not.toBe(null);
  });

  test("Customer Sign In", async () => {
    try {
      const customerSigninResponse = await customerSignin(
        authToken,
        testEnv.CUSTOMER_MOBILE
      );
      otpId = customerSigninResponse.data.otpId;
      expect(otpId).not.toBe(null);
      expect(customerSigninResponse.message).toBe("Login Successfully..");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Verify OTP", async () => {
    try {
      const verifyOtpResponse = await verifyOtp(otpId, {
        language: "en",
        platform: 2,
        currencysymbol: "4oK5",
        currencycode: "INR",
        "Content-Type": "application/json; charset=UTF-8",
        Authorization: `${authToken}`,
      });
      authToken = verifyOtpResponse.data.token.accessToken;
      expect(verifyOtpResponse.data.logData.usertype).toBe("user");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Get config auth token", async () => {
    try {
      const configTokenResponse = await configToken(authToken);
      expect(configTokenResponse.message).toBe("Success.");
      authToken = configTokenResponse.data.token.accessToken;
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Customer Logout", async () => {
    try {
      const logoutResponse = await customerLogout(authToken);
      expect(logoutResponse.message).toBe("Successfully Logged Out.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
