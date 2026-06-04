interface Data {
  discountAmount: number;
}
interface PromocodeData {
  isPromoCodeApplied: boolean;
  promo_id: string;
  promo_code: string;
  data: Data;
}
interface TimeStamp {
  created: number;
  accepted: number;
  onTheWay: number;
  arrived: number;
  loaded: number;
  journeyStart: number;
  reachedDrop: number;
  unloaded: number;
  journeyComplete: number;
  cancelled: number;
  expired: number;
}
interface Driver {
  driverId: string;
  name: string;
  phone: string;
  profilePic: string;
  locationHeading: number;
  latitude: number;
  longitude: number;
  averageRating: number;
  mqttTopic: string;
  mqttLocationTopic: string;
}
interface Vehicle {
  typeId: string;
  typeName: string;
  typeImage: string;
  plateNo: string;
  makeModel: string;
  vehicleImage: string;
  mapIcon: string;
}
interface Pickup {
  address: string;
  latitude: number;
  longitude: number;
}
interface SomeOne {
  isSomeOneElseBooking: number;
  name: string;
  email: string;
  mobile: string;
  roomNumber: string;
  userType: string;
  userTypeText: string;
}
interface Location {
  latitude: number;
  longitude: number;
}
interface TowTruckService {
  title: string;
  fee: string;
  id: string;
  location: Location;
}
interface SdkPayload {
  order_id: string;
  amount: string;
  customer_id: string;
  customer_email: string;
  customer_phone: string;
  payment_page_client_id: string;
  action: string;
  description: string;
  first_name: string;
  last_name: string;
}
interface Datum {
  bookingId: string;
  title: string;
  statusText: string;
  status: number;
  bookingType: number;
  bookingTypeText: string;
  paymentType: number;
  paymentTypeText: string;
  payByWallet: number;
  createdDate: string;
  bookingDate: string;
  bookingDateTimestamp: number;
  bookingRequestTimeRide: number;
  customerName: string;
  timeLeftForRequest: number;
  trackingUrl: string;
  cityName: string;
  cityId: string;
  countryName: string;
  countryId: string;
  currency: string;
  currencyAbbr: string;
  currencySymbol: string;
  amount: number;
  actualAmount: number;
  promoCode: string;
  promocodeData: PromocodeData;
  timeStamp: TimeStamp;
  driver: Driver;
  vehicle: Vehicle;
  pickup: Pickup;
  drop: Pickup;
  securityCode: number;
  deviceId: string;
  someOne: SomeOne;
  totalWithouttowTruckfee: string;
  towTruckServices: TowTruckService[];
  isMultiStop: boolean;
  multiStops: any[];
  paymentStatus: number;
  paymentUrl: string;
  isRental: boolean;
  sdkPayload: SdkPayload;
  estimateId: string;
}
export interface ActiveRidesResponseInterface {
  message: string;
  data: Datum[];
}
