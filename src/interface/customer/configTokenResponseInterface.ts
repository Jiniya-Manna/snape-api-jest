interface BreakSettingsDriver {
  maxTimeAllowedPerBreak: number;
  maxbreaksAllowedPerDay: number;
}
interface HelpDetails {
  contactPerson: string;
  contactPersonEmail: string;
  phoneNumber: string;
  countryCode: string;
}
interface RewardSetting {
  defaultCurrency: string;
  defaultCurrencySymbol: string;
  usageLimitPercentage: number;
  usageLimitMax: number;
}
interface ZeroStoreAddress {
  countryId: number;
  postCode: string;
  city: string;
  address: string;
  state: string;
  addressArea: string;
  locality: string;
  googlePlaceId: string;
  googlePlaceName: string;
  route: string;
  areaOrDistrict: string;
  country: string;
  lat: number;
  long: number;
  addressLine2: string;
}
interface ZeroStore {
  brandName: string;
  contactPerson: string;
  contactPersonEmail: string;
  phoneNumber: string;
  countryCode: string;
}
interface AppBankDetails {
  acHolderName: string;
  acNo: number;
  SWIFTCode: string;
  BankName: string;
  BankAddress: string;
  IFSCcode: string;
}
interface EtaSource {
  getDriverSource: number;
  enroutePickUpSource: number;
  enrouteDropSource: number;
  fareEstimateETA: number;
  reverseGeoCoding: number;
  turfOnOff: boolean;
  getDriverSourceText: string;
  enroutePickUpSourceText: string;
  enrouteDropSourceText: string;
  fareEstimateTextETA: string;
  reverSeGeoCodingTextETA: string;
}
interface IdProof {
  idProofTypeId: string;
  idProofTypeTitle: string;
  idProofFront: string;
  idProofBack: string;
  idProofStatus: number;
}
interface Token {
  accessExpireAt: number;
  accessToken: string;
  refreshToken: string;
}
interface ReferralCodeShareText {
  en: string;
}
interface UserReferralDescription {
  referralCodeText: number;
  referralCodeShareText: ReferralCodeShareText;
}
interface Data {
  laterBookingBufferTimeInMinute: number;
  laterBookingForRideBufferTimeInMinute: number;
  googleMapKey: string;
  getDriverForCustomer: number;
  inAppCalling: boolean;
  breakSettingsDriver: BreakSettingsDriver;
  getDriverApiIntervalTime: number;
  rideFlow: boolean;
  helpDetails: HelpDetails;
  rewardSetting: RewardSetting;
  zeroStoreAddress: ZeroStoreAddress;
  zeroStore: ZeroStore;
  appBankDetails: AppBankDetails;
  etaSource: EtaSource;
  idProof: IdProof;
  isZendesk: boolean;
  stripeKeySecret: string;
  token: Token;
  expireTime: number;
  userReferralDescription: UserReferralDescription;
}
export interface ConfigTokenResponseInterface {
  message: string;
  data: Data;
}
