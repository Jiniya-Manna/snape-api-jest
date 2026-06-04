interface Data {
  lastDueMsg: string;
  isLastDueAvailable: boolean;
  pickupAddress: string;
  businessName: string;
  bookingDate: string;
}
export interface LastDuePaymentResponseInterface {
  message: string;
  data: Data;
}
