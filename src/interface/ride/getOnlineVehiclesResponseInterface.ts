interface CityData {
  countryId: string;
  countryName: string;
  cityId: string;
  cityName: string;
  currency: string;
  currencySymbol: string;
  isTowingEnable: boolean;
  gmtTime: string;
  isCashEnable: boolean;
  isCardEnable: boolean;
  isPaidByReceiverEnable: boolean;
  isEmergencyContactEnable: boolean;
  radiusforsomeOneElseBooking: number;
  radiusforDriverApiCall: number;
  isCorporateEnable: boolean;
  isFavoriteDriverEnable: boolean;
  maxEtaDistanceInMeters: number;
  maxEtaTimeInSeconds: number;
  perHandlersPrice: number;
  maxHandlers: number;
  handlerNote: string;
}
interface Location {
  lon: number;
  lat: number;
}
interface Driver {
  _id: string;
  vehicleId: string;
  locationHeading: number;
  location: Location;
  isFavouriteDriver: boolean;
  vehicleTypeIds: string[];
  eta: number;
  distance: number;
  isFakeDriver: boolean;
}
interface VehicleType {
  typeId: string;
  typeName: string;
  typeTerms: string;
  bookingType: number;
  bookingTypeText: string;
  vehicleDimension: string;
  vehicleLength: string;
  vehicleWidth: string;
  vehicleHeight: string;
  vehicleCapacity: string;
  vehicleImgOn: string;
  vehicleImgOff: string;
  vehicleMapIcon: string;
  vehiclePreviewIcon: string;
  businessType: number;
  isSpecialType: boolean;
  isPremium: boolean;
  specialTypes: any[];
  seatingCapacity: number;
  drivers: Driver[];
  isRental: boolean;
  eta: number;
  distance: number;
  CommoditiesAllowed: any[];
  isDropLocationMandatory: boolean;
  vehicleModel: string;
}
interface CustomerData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  mobile: string;
  hasCorporateAccounts: boolean;
  institutionRes?: any;
  corporateAccounts?: any;
}
interface Data {
  cityData: CityData;
  vehicleTypes: VehicleType[];
  hotelName: string;
  isHotelExist: boolean;
  customerData: CustomerData;
}
export interface GetOnlineVehiclesResponseInterface {
  code: number;
  message: string;
  data: Data;
}
