interface Token {
  accessExpireAt: number;
  accessToken: string;
  refreshToken: string;
}
interface VehicleDetail {
  _id: number;
  colour: string;
  goodTypes: any[];
  plateNo: string;
  towing: string;
  typeName: string;
  vehicleId: string;
  vehicleImage: string;
  vehicleMake: string;
  vehicleMapIcon: string;
  vehicleModel: number;
  vehicleYear: string;
}
interface Data {
  driverId: string;
  providerId: string;
  token: Token;
  driverType: number;
  currencySymbol: string;
  currencyCode: string;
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
  profilePic: string;
  fcmTopic: string;
  verifyType: number;
  fcmTopics: string[];
  serviceZones: any[];
  cityId: string;
  serviceType: number;
  defaultBankAccount: string;
  country: string;
  driverLicenseFront: string;
  driverLicenseBack: string;
  driverLicenseExpiry: string;
  countryName: string;
  cityName: string;
  dob: string;
  previousStatus: number;
  busy: boolean;
  isCareAgreementAccepted: boolean;
  driverSnapeeId: string;
  vehicleDetail: VehicleDetail;
  isometricUserId: string;
  isometrikUserToken: string;
  isContract: boolean;
  mqttTopic: string;
  mqttLocationTopic: string;
}
export interface VerifyOtpResponseInterface {
  data: Data;
}
