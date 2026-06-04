interface Data {
  gmtTimestamp: number;
  currencySymbol: string;
  currencyAbbr: number;
  rideAppts: any[];
  rideApptsPendingReview: any[];
  rideApptsPendingPayment: any[];
  isWaitingTimerEnable: boolean;
  MasterStatus: number;
}
export interface BookingsAssignedResponseInterface {
  message: string;
  data: Data;
}
