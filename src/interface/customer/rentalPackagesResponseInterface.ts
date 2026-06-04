interface Datum {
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
export interface RentalPackageResponseInterface {
  message: string;
  data: Datum[];
  currencyAbbr: number;
  currencySymbol: string;
}
