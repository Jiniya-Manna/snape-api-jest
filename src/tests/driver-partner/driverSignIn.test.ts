import { verifyOtp } from "../../utils/verifyOtp";
import { VerifyOtpResponseInterface } from "../../interface/driver/verifyOtpResponseInterface";
import { driverSignInApi } from "../../api/driver/driverSignin";
import { testEnv } from "../../utils/test-env";

describe("Driver Login Flow", () => {
  let otpId: string;

  test("Driver Sign In", async () => {
    try {
      const driverSigninResponse = await driverSignInApi(testEnv.DRIVER_MOBILE);

      otpId = driverSigninResponse.data.otpId;

      expect(driverSigninResponse.data.otpId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  test("Verify OTP", async () => {
    try {
      const res: VerifyOtpResponseInterface = await verifyOtp(otpId, {
        language: "en",
        platform: 2,
        currencysymbol: "$",
        currencycode: "INR",
        "Content-Type": "application/json; charset=UTF-8",
      });
      expect(res.data.driverId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
