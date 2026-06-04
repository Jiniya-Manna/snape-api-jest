import { DriverSignupResponseInterface } from "../../interface/driver/driverSignupResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const driverSignupPayload = (
  email: string,
  mobile: string,
  countryId: string,
  userName: string
) => {
  return {
    adharBackSide: testEnv.UPLOADED_IMAGE_URL,
    adharFrontSide: testEnv.UPLOADED_IMAGE_URL,
    adharNumber: "123412341234",
    altCountryCode: "+91",
    altMobile: "",
    appVersion: "1.0.0",
    bankAccountNumber: "",
    bankHolderName: "",
    bankIdProof: "",
    bankIfscCode: "",
    bankName: "",
    categoryId: "",
    categoryName: {
      en: "",
    },
    cityId: testEnv.CITY_ID,
    cityName: "Kolkata",
    countryCode: "+91",
    countryId,
    countryName: "India",
    dateOfBirth: "2007-04-04",
    deviceId: "1a645726a5ca2aa0",
    deviceMake: "M2101K7BI",
    deviceModel: "M2101K7BI",
    deviceOsVersion: "13",
    deviceType: 2,
    driverIDProof: testEnv.UPLOADED_IMAGE_URL,
    driverLicense: testEnv.UPLOADED_IMAGE_URL,
    driverLicenseExpiry: "2031-04-03",
    driverLicenseIssue: "2025-04-03",
    driverLicenseNumber: crypto.randomUUID().substring(0, 16),
    driverType: 2,
    email,
    firstName: userName,
    gender: 2,
    identityLivePhoto: testEnv.UPLOADED_IMAGE_URL,
    ipAddress: "192.168.68.105",
    isBankDetailSkip: 0,
    lastName: "dev",
    latitude: 22.5775882,
    longitude: 88.4314029,
    mobile,
    panCardFrontSide: testEnv.UPLOADED_IMAGE_URL,
    panCardNumber: "QERYUUJHVG",
    serviceType: 1,
    storeFrontType: "",
    storeFrontTypeId: 0,
    storeId: "",
    storeName: "",
    storeType: "",
    storeTypeId: 0,
    supportedDeliveryType: 0,
    type: 1,
    vendorCode: "",
    zones: [],
  };
};

const driverSignupHeaders = {
  "accept-encoding": "gzip",
  connection: "Keep-Alive",
  currencycode: "INR",
  currencysymbol: "$",
  host: new URL(testEnv.BASE_URL).hostname,
  language: "en",
  platform: 2,
  "user-agent": "okhttp/5.0.0-alpha.2",
};

export async function driverSignupNew(
  email: string,
  mobile: string,
  countryId: string,
  userName: string
) {
  const driverSignupResponse: DriverSignupResponseInterface =
    await apiClient.post(
      driverRoutes.driverSignupRoute,
      driverSignupPayload(email, mobile, countryId, userName),
      { headers: driverSignupHeaders }
    );
  return driverSignupResponse;
}
