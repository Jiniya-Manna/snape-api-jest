import { faker } from "@faker-js/faker/.";
import { countryList } from "../../api/driver/countryList";
import { countrySelection } from "../../api/driver/countrySelection";
import { emailPhoneValidateDriver } from "../../api/driver/emailPhoneValidateDriver";
import { sendOTPDriver } from "../../api/driver/sendOTPDriver";
import { verifyOtp } from "../../utils/verifyOtp";
import { driverSignupNew } from "../../api/driver/driverSignupApi";
import { superAdminLogin } from "../../api/superAdmin/superAdminLogin";
import { driverProfile } from "../../api/superAdmin/driverProfile";
import { viewDriverDetails } from "../../api/superAdmin/viewDriverDocs";
import { driverDocVerification } from "../../api/superAdmin/driverDocVerification";
import { driverSignin } from "../../utils/driver-login";

describe("Driver Signup Flow", () => {
  let countryId: string;
  let mobile: string = `12345${faker.number.int({
    min: 30000,
    max: 99999,
  })}`;
  let email: string = faker.internet.email();
  let userName: string = `automation-${faker.person.firstName()}${crypto.randomUUID()}`;
  let otpId: string;
  let adminToken: string;
  let driverId: string;

  // View the total list of countries
  test("View the Countries list", async () => {
    try {
      const countryResponse = await countryList();
      countryResponse.data.forEach((country) => {
        if (country.countryName === "India") countryId = country._id;
      });
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Select the country from the list
  test("Country Selection", async () => {
    try {
      const countrySelectionResponse = await countrySelection(countryId);
      expect(countrySelectionResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Validate the email and phone number
  test("Email Phone Validate", async () => {
    try {
      const emailPhoneValidateResponse = await emailPhoneValidateDriver(email);
      expect(emailPhoneValidateResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Send the otp
  test("Send OTP", async () => {
    try {
      const sendOTPResponse = await sendOTPDriver(
        mobile,
        email,
        userName,
        "driver Signup Verification Code"
      );
      otpId = sendOTPResponse.data.otpId;
      expect(sendOTPResponse.message).toBe(
        "successfully send verification code.."
      );
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Verify the OTP
  test("Verify OTP", async () => {
    try {
      const verifyOtpResponse = await verifyOtp(otpId, {
        "Content-Type": "application/json; charset=UTF-8",
        currencycode: "INR",
        currencysymbol: "$",
        language: "en",
        platform: 2,
      });
      expect(verifyOtpResponse).toHaveProperty("data");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Create a new driver
  test("Driver Signup new", async () => {
    try {
      const driverSignupResponse = await driverSignupNew(
        email,
        mobile,
        countryId,
        userName
      );

      driverId = driverSignupResponse.data.driverId;
      expect(driverSignupResponse.message).toBe(
        "Thank you for registering on SnapE Cabs as a driver , your profile is under review and we will let you know the status of the same via email"
      );
      expect(driverSignupResponse.data.token).not.toBe(null);
      expect(driverSignupResponse.data.mobile.toLowerCase()).toBe(
        mobile.toLowerCase()
      );
      expect(driverSignupResponse.data.email.toLowerCase()).toBe(
        email.toLowerCase()
      );
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Super admin logs in
  test("Super Admin login", async () => {
    try {
      const superAdminLoginResponse = await superAdminLogin();
      adminToken = superAdminLoginResponse.data.accessToken;
      expect(adminToken).not.toBe(null);
      expect(superAdminLoginResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // View driver document details
  test("View driver document details as [super admin]", async () => {
    try {
      const viewDriverDocsResponse = await viewDriverDetails(
        adminToken,
        driverId
      );
      expect(viewDriverDocsResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Super admin approves the live photo of the driver
  test("Driver Live Photo Verification as [super admin]", async () => {
    try {
      const driverDocVerifyResponse = await driverDocVerification(
        adminToken,
        driverId,
        1
      );
      expect(driverDocVerifyResponse.message).toBe("Updated Successfully.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Super admin approves the Driving license of the driver
  test("Driver Driving License Document Verification as [super admin]", async () => {
    try {
      const driverDocVerifyResponse = await driverDocVerification(
        adminToken,
        driverId,
        2
      );
      expect(driverDocVerifyResponse.message).toBe("Updated Successfully.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Super admin approves the Aadhar card of the driver
  test("Driver Aadhar Card Document Verification as [super admin]", async () => {
    try {
      const driverDocVerifyResponse = await driverDocVerification(
        adminToken,
        driverId,
        3
      );
      expect(driverDocVerifyResponse.message).toBe("Updated Successfully.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Super admin approves the PAN card of the driver
  test("Driver PAN Card Document Verification as [super admin]", async () => {
    try {
      const driverDocVerifyResponse = await driverDocVerification(
        adminToken,
        driverId,
        4
      );
      expect(driverDocVerifyResponse.message).toBe("Updated Successfully.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Super admin Approves the driver profile
  test("View driver profiles as [super admin]", async () => {
    try {
      const driverProfileResponse = await driverProfile(adminToken, driverId);
      expect(driverProfileResponse.message).toBe(
        "Profile updated successfully."
      );
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Driver logs in
  test("Driver Sign In", async () => {
    try {
      const driverSignIn = await driverSignin(mobile);
      expect(driverSignIn.data.driverId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
