interface VehicleTyp {
  vehicleId: string;
  vehicleTypeId: string;
  isDefaultVehicleType: boolean;
  vehicleTypeName: string;
  minimumFare: number;
  mileagePrice: number;
  vehicleImgOn: string;
  currencyAbbr: string;
  currencySymbol: string;
  distanceMetrics: string;
}
interface Data {
  vehicleTyps: VehicleTyp[];
}
export interface ScanQRResponseInterface {
  message: string;
  data: Data;
}
