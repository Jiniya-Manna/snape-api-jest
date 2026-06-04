interface Vehicle {
  typeId: string;
  vehicleImage: string;
  plateNo: string;
  colour: string;
  makeModel: string;
}
interface Tip {
  isTip: boolean;
  isTipEnable: number;
  tipType: number;
  tipValues: string;
}
interface Location {
  longitude: number;
  latitude: number;
}
interface ExtraFee {
  title: string;
  fee: number;
  location: Location;
}
interface PaymentMethod {
  cardType: string;
  cashCollected: number;
  cardDeduct: number;
  walletTransaction: number;
  RewardWalletBalance: number;
}
interface Invoice {
  paymentType: number;
  paymentTypeText: string;
  currencySymbol: string;
  currency: string;
  currencyAbbr: number;
  tip: Tip;
  driverId: string;
  isFavouriteDriver: boolean;
  driverName: string;
  driverProfilePic: string;
  isomatricChatUserId: string;
  isometrikUserToken: string;
  pickupAddress: string;
  dropAddress: string;
  isMultiStop: boolean;
  multiStops: any[];
  sosRaised: boolean;
  makeModel: string;
  bookingDate: string;
  bookingDateTimestamp: number;
  pickupTime: string;
  dropTime: string;
  signature: string;
  time: string;
  waitingTime: string;
  distance: string;
  isMinFeeApplied: number;
  minFee: number;
  baseFee: number;
  timeFee: number;
  distanceFee: number;
  tollFee: number;
  tollUnits: string;
  tollCurrencyCode: string;
  waitingFee: number;
  laterBookingAdvanceFee: number;
  lastDue: number;
  subTotal: number;
  discount: number;
  total: number;
  extraFees: ExtraFee[];
  isRental: boolean;
  packageTitle: string;
  cityId: string;
  cityName: string;
  estimateId: string;
  rideFare: number;
  gstFee: number;
  subTotalFare: number;
  paymentMethod: PaymentMethod;
}
interface Data {
  discountAmount: number;
}
interface PromocodeData {
  isPromoCodeApplied: boolean;
  promo_id: string;
  promo_code: string;
  data: Data;
}
interface CustomerVehicleDetails {}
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
interface Data2 {
  bookingId: string;
  status: number;
  statusText: string;
  isCustomerOtpEnable: boolean;
  customerOtp: number;
  customerRentalOtp: number;
  vehicle: Vehicle;
  invoicePdfUrl: string;
  waitingTimeSeconds: number;
  invoice: Invoice;
  promocodeData: PromocodeData;
  paymentType: number;
  paymentTypeText: string;
  extraNotes: string;
  customerVehicleDetails: CustomerVehicleDetails;
  paymentStatus: number;
  paymentUrl: string;
  packagedeatils: CustomerVehicleDetails;
  rentalPackageUpdateNotificationSent: boolean;
  isRentalPackageDismissed: boolean;
  sdkPayload: SdkPayload;
  offerCampaignData: CustomerVehicleDetails;
  campaignDiscountAmt: number;
  offerCampaign: boolean;
  routeApiTimeLimit: number;
  helpText: any[];
}
interface Pickup {
  placeId: string;
  placeName: string;
  taggedAs: string;
  address: string;
  city: string;
  area: string;
  state: string;
  postalCode: string;
  country: string;
  location: Location;
  specialPickup: string;
}
interface Drop {
  placeId: string;
  placeName: string;
  address: string;
  area: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  location: Location;
}
interface Vehicle2 {
  typeId: string;
  mapIcon: string;
  plateNo: string;
  colour: string;
  typeName: string;
  makeModel: string;
}
interface Driver {
  driverId: string;
  name: string;
  phone: string;
  email: string;
  profilePic: string;
  isomatricChatUserId: string;
  isometrikUserToken: string;
  latitude: number;
  longitude: number;
  averageRating: number;
  mqttTopic: string;
  mqttLocationTopic: string;
  deviceType: number;
  locationCheck: string;
  batteryPercentage: string;
  appversion: string;
}
interface VehicleDetails {
  _id: string;
  plateNo: string;
  vehicleImage: string;
  vehicleModel: string;
  vehicleMake: string;
  vehicleYear: string;
  colour: string;
  colorMulitLang?: any;
  vehicleId: string;
  towing: boolean;
  vehicleMapIcon: string;
  typeName: string;
  status: number;
  updatedBy: string;
  modelid: string;
}
interface GoHomeAddressDetails {
  _id: string;
  placeName: string;
  placeAddress: string;
  cityName: string;
  state: string;
  country: string;
  zipCode: string;
  status: number;
  statusText: string;
  dispatchRadius: number;
  location: Location;
}
interface Dispatched {
  driverId: string;
  driversLatLongs: string;
  sendOn: number;
  expireOn: number;
  vehicleDetails: VehicleDetails;
  storeId: string;
  status: string;
  mqttTopic: string;
  acceptedOn: number;
  driverSnapeeId: string;
  deadheadMetrics: string;
  fName: string;
  email: string;
  receiveDt: number;
  expiryTime: number;
  driverAcceptTime: number;
  isGoHomeEnabled: boolean;
  goHomeAddressDetails: GoHomeAddressDetails;
  sort: number[];
  lName: string;
  image: string;
  mobile: string;
  serverTime: number;
  rejectedOn: number;
  sentBookingToOnTripDriver: boolean;
  deadheadDistanceInMetrics: number;
  fcmTopic: string;
  ackTime: number;
  receivedOn: number;
  deadheadTimeInSeconds: number;
  ReceiveDt: number;
}
interface Location2 {
  longitude: number | string;
  latitude: number | string;
}
interface Activity {
  bookingId: string;
  status: number;
  stausUpdatedBy: string;
  userId: string;
  timeStamp: number;
  location: Location2;
  message: string;
  ip: string;
}
interface TimeStamp {
  created: number;
  accepted: number;
  onTheWay: number;
  arrived: number;
  journeyStart: number;
  journeyComplete: number;
  cancelled: number;
  expired: number;
}
interface DataForDispatcher {
  bookingId: string;
  status: number;
  statusText: string;
  pickup: Pickup;
  drop: Drop;
  unassignedManually: boolean;
  centralDispatchExpriryTimer: number;
  amount: number;
  distance: number;
  isRental: boolean;
  isMultiStop: boolean;
  multiStops: any[];
  sosRaised: boolean;
  vehicle: Vehicle2;
  driver: Driver;
  paymentType: number;
  paymentTypeText: string;
  bookingType: number;
  bookingTypeText: string;
  serviceType: number;
  serviceTypeText: string;
  dispatched: Dispatched[];
  dispatchedCount: number;
  preference: any[];
  dispatchMode: number;
  promoCode: string;
  cityId: string;
  cityName: string;
  activities: Activity[];
  timeStamp: TimeStamp;
  paymentStatus: number;
  paymentUrl: string;
  packagedeatils: CustomerVehicleDetails;
  rentalPackageUpdateNotificationSent: boolean;
  isRentalPackageDismissed: boolean;
  sdkPayload: SdkPayload;
}
export interface BookingDetailsResponseInterface {
  message: string;
  data: Data2;
  dataForDispatcher: DataForDispatcher;
  odrdbookingDetails: CustomerVehicleDetails;
}
