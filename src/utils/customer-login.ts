import { customerSignin } from "../api/customer/customerSignin";
import { guestSignin } from "../api/customer/guestSignin";
import { testEnv } from "./test-env";
import { verifyOtp } from "./verifyOtp";

export async function customerLogin() {
  let customerAuthToken = await guestSignin();

  const customerSigninResponse = await customerSignin(
    customerAuthToken,
    testEnv.CUSTOMER_MOBILE
  );
  const otpId = customerSigninResponse.data.otpId;

  const verifyOtpResponse = await verifyOtp(otpId, {
    language: "en",
    platform: 2,
    currencysymbol: "4oK5",
    currencycode: "INR",
    "Content-Type": "application/json; charset=UTF-8",
    Authorization: `${customerAuthToken}`,
  });
  customerAuthToken = verifyOtpResponse.data.token.accessToken;

  return customerAuthToken;
}
