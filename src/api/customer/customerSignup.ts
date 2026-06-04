import { CustomerSignupResponseInterface } from "../../interface/customer/customerSignUpResponseInterface";
import { apiClient } from "../../utils/axios-client";
import { faker } from "@faker-js/faker";
import { testEnv } from "../../utils/test-env";
import { customerRoutes } from "../../routes/customerRoutes";

const customerSignupHeaders = (authToken: string) => {
  return {
    "accept-encoding": "gzip",
    connection: "Keep-Alive",
    currencycode: "USD",
    currencysymbol: "$",
    host: new URL(testEnv.BASE_URL).hostname,
    language: "en",
    platform: 2,
    "user-agent": "okhttp/5.0.0-alpha.10",
    authorization: authToken,
  };
};

const customerSignupPayload = (phone: string, email: string) => {
  return {
    appVersion: "2.3.9",
    city: "",
    country: "",
    countryCode: "+91",
    customerType: 1,
    dateOfBirth: "20-03-2025",
    deviceId: "f34b3875d7268731",
    deviceMake: "vivo",
    deviceModel: "V2230",
    deviceOsVersion: "15",
    deviceTime: "1742470023709",
    deviceType: 2,
    email,
    facebookId: "",
    firstName: faker.person.firstName(),
    gender: 3,
    googleId: "",
    institutionType: 0,
    ipAddress: "192.168.0.0",
    lastName: faker.person.lastName(),
    latitude: "0.0",
    longitude: "0.0",
    mobile: phone,
    password: "",
    profilePicture: "",
    referralCode: "",
    signUpType: 1,
    sortCountryCode: "",
    state: "",
    termsAndCond: 1,
    userType: 1,
  };
};

export async function customerSignup(
  phone: string,
  email: string,
  authToken: string
) {
  const customerSignup: CustomerSignupResponseInterface = await apiClient.post(
    customerRoutes.signupRoute,
    customerSignupPayload(phone, email),
    { headers: customerSignupHeaders(authToken) }
  );
  return customerSignup;
}
