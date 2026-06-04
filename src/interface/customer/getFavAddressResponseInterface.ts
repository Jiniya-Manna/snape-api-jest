interface Datum {
  _id: string;
  name: string;
  mobileNumberCode: string;
  mobileNumber: string;
  addLine1: string;
  addLine2: string;
  flatNumber: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  countryCode: string;
  placeId: string;
  pincode: string;
  latitude: number;
  longitude: number;
  taggedAs: string;
  userId: string;
  default: boolean;
  countryId: string;
  cityId: string;
  cityName: string;
  zoneId: string;
  zoneName: string;
}
export interface GetFavAddressResponseInterface {
  message: string;
  data: Datum[];
}
