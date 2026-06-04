interface Token {
  accessExpireAt: number;
  accessToken: string;
  refreshToken: string;
}
interface Data {
  mqttTopic: string;
  mqttLocationTopic: string;
  driverId: string;
  providerId: string;
  token: Token;
  driverType: number;
  zonesRes: any[];
  currencySymbol: string;
  supportedDeliveryType: number;
  serviceAvailability: number;
  googleMapKeyMqtt: string;
  name: string;
  firstName: string;
  lastName: string;
  storeId: string;
  storeName: string;
  planID: string;
  planName: string;
  email: string;
  mobile: string;
  countryCode: string;
  fcmTopic: string;
  fcmTopics: string[];
  serviceZones: any[];
  cityId: string;
  serviceType: number;
  defaultBankAccount: string;
  country: string;
  enableBankAccount: number;
  driverLicenseFront: string;
  driverLicenseBack: string;
  driverLicenseExpiry: string;
  cityName: string;
  dob: string;
  dateOfBirth: string;
  previousStatus: number;
  busy: boolean;
  isCareAgreementAccepted: boolean;
  geoSparkUserId: string;
  isBankDetailSkip: number;
}
export interface DriverSignupResponseInterface {
  message: string;
  data: Data;
}
