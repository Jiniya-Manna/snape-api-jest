import { customerSignup } from "../../api/customer/customerSignup";
import { sendOtp } from "../../api/customer/sendOtp";
import { verifyOtp } from "../../api/customer/verifyOtp";
import { faker } from "@faker-js/faker";
import { guestSignin } from "../../api/customer/guestSignin";
import { emailPhoneValidate } from "../../api/customer/emailPhoneValidate";
import { customerSignin } from "../../api/customer/customerSignin";

describe("Customer SignUp Flow", () => {
  let otpId: string;
  let phone: string = faker.phone.number().split("-").join("");
  let email: string = faker.internet.email();
  let authToken: string;

  test("Guest sign in", async () => {
    authToken = await guestSignin();
    expect(authToken).not.toBe(null);
  });

  test("Email Phone Validate", async () => {
    try {
      const emailPhoneValidateResponse = await emailPhoneValidate(
        authToken,
        email
      );
      expect(emailPhoneValidateResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Send OTP", async () => {
    try {
      const sendOtpResponse = await sendOtp(phone, authToken);
      otpId = sendOtpResponse.data.otpId;
      expect(sendOtpResponse.data).toHaveProperty("otpId");
      expect(sendOtpResponse.message).toBe(
        "successfully send verification code.."
      );
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Verify OTP", async () => {
    const verifyOtpResponse = await verifyOtp(otpId, authToken);
    expect(verifyOtpResponse).toHaveProperty("data");
  });

  test("Customer Signup", async () => {
    try {
      const customerSignupResponse = await customerSignup(
        phone,
        email,
        authToken
      );
      expect(customerSignupResponse.message).toBe("Success.");
      expect(customerSignupResponse.data.token).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("The newly added customer logs in", async () => {
    try {
      const customerSigninResponse = await customerSignin(authToken, phone);
      otpId = customerSigninResponse.data.otpId;
      expect(otpId).not.toBe(null);
      expect(customerSigninResponse.message).toBe("Login Successfully..");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
