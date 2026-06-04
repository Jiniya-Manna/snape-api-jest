interface Data {
  id: string;
  planName: string;
  cityId: string;
  cityName: string;
  numberOfHoursIncluded: number;
  mileageIncluded: number;
  mileageUnits: string;
  description: string;
  priceOfPlan: number;
  priceOfPlanX: number;
  vehicleTypes: string[];
  overageHourRate: number;
  overageMileageRate: number;
  isRental: boolean;
}
export interface UpgradeRentalPackageResponseInterface {
  message: string;
  data: Data;
  currencyAbbr: number;
  currencySymbol: string;
}
