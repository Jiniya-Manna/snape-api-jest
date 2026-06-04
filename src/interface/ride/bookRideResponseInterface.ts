interface Data {
  bookingId: string;
  bookingRequestTimeRide: number;
  vehicleTypeName: string;
  pickupAddress: string;
  pickupLatitude: number;
  pickupLongitude: number;
  dropAddress: string;
  bookingDate: string;
  bookingTime: string;
}
export interface BookRideResponseInterface {
  message: string;
  data: Data;
}
