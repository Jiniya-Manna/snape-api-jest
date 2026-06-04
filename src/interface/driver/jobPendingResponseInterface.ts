interface CreatedBy {
  createdBy: number;
  createdByText: string;
  userId: string;
  name: string;
  email: string;
  mobile: string;
  countryCode: string;
  role: string;
}
interface RentalPackageDetails {
  id: string;
  planName: string;
  cityId: string;
  cityName: string;
  numberOfHoursIncluded: number;
  mileageIncluded: number;
  mileageUnits: string;
  description: string;
  priceOfPlan: number;
  overageHourRate: number;
  overageMileageRate: number;
}
interface Location {
  dropLongitude: number;
  dropLatitude: number;
}
interface MultiStop {
  dropPlaceId: string;
  dropPlaceName: string;
  dropAddress: string;
  dropCity: string;
  dropArea: string;
  dropState: string;
  dropPostalCode: string;
  dropCountry: string;
  location: Location;
  specialPickup: string;
  dropTaggedAs: string;
  id: string;
  status: number;
  statusText: string;
}
interface Data {
  ackCalled: boolean;
  action: number;
  jobId: string;
  orderId: string;
  pickupAddress: string;
  deliveryAddress: string;
  serverTime: number;
  mqttTopic: string;
  ExpiryTimer: number;
  distance: number;
  paymentType: number;
  paymentTypeText: string;
  payByWallet: boolean;
  deliveryFee: number;
  tip: number;
  estimatedTime: number;
  currency: string;
  currencySymbol: string;
  mileageMetric: string;
  bookingType: number;
  bookingTypeMsg: string;
  jobFor: number;
  jobForText: string;
  isCorporateBooking: boolean;
  customerName: string;
  customerNumber: string;
  customerId: string;
  createdBy: CreatedBy;
  customerProfilePic: string;
  otpRequired: boolean;
  customerVehicleDetails: string;
  budget: number;
  cashCollection: number;
  totalWeight: number;
  pickupDeadheadTime: number;
  dropDeadheadTime: number;
  pickupDeadheadDistance: number;
  dropDeadheadDistance: number;
  weightUnit: string;
  isRental: boolean;
  rentalPackageDetails: RentalPackageDetails;
  isMultiStops: boolean;
  multiStops: MultiStop[];
  bookingDateTimestamp: number;
  customerExoPhone: string;
  driverExoNumber: string;
}
export interface JobPendingResponseInterface {
  message: string;
  data: Data;
}
