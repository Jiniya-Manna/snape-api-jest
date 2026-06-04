interface Token {
  accessExpireAt: number;
  accessToken: string;
  refreshToken: string;
}
interface Location {
  lat: number;
  long: number;
}
interface Data {
  token: Token;
  userId: string;
  userType: number;
  customerType: number;
  countryCode: string;
  currencySymbol: string;
  currencyCode: string;
  email: string;
  fcmTopic: string;
  mqttTopic: string;
  city: string;
  region: string;
  country: string;
  countryName: string;
  location: Location;
  name: string;
  firstName: string;
  mobile: string;
  number: string;
  customerTypeText: string;
  lastName: string;
  isomatricChatUserId: string;
  gender: number;
  genderText: string;
  nationality: string;
}
export interface CustomerSignupResponseInterface {
  message: string;
  data: Data;
}
