interface Datum {
  _id: string;
  userId: string;
  contactName: string;
  contactNumber: string;
  contactImage: string;
  status: number;
  statusText: string;
}
export interface ViewEmergencyContactResponseInterface {
  message: string;
  data: Datum[];
}
