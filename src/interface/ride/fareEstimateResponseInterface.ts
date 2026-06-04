interface Data {
  discountAmount: number;
}
interface PromoCodeData {
  data: Data;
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
interface OfferCampaignData {
  offerCampainId: string;
  campaignName: string;
  data: Data;
}
interface Datum {
  surgeApplied: boolean;
  surgePrice: number;
  surgePriceText: string;
  currency: string;
  currencyAbbrText: string;
  currencyAbbr: number;
  currencySymbol: string;
  timeMetrics: string;
  minFee: number;
  baseFare: string;
  mileageFare: string;
  timeFare: string;
  laterBookingAdvanceFee: number;
  freeTime: number;
  duration: string;
  tripETA: number;
  tollFee: number;
  tollUnits: number;
  tollCurrencyCode: string;
  durationCharged: string;
  timeFee: string;
  freeDistance: number;
  distance: string;
  distanceCharged: string;
  distanceFee: string;
  isPromoCodeApplied: boolean;
  promoCodeData: PromoCodeData;
  subTotal: number;
  finalAmtWithDiscount: string;
  finalAmount: string;
  estimateId: string;
  extraFees: ExtraFee[];
  towTruckServices: any[];
  finalAmountString: string;
  vehicleTypeId: string;
  vehicleTypeName: string;
  bookingPreferenceText: any[];
  mileageMetricText: string;
  cityId: string;
  cityName: string;
  countryId: string;
  countryCode: string;
  paymentType: number;
  cardId: string;
  GSTName: string;
  GSTFee: number;
  GSTOnAppCommission: number;
  rideFare: string;
  gstFee: string;
  offerCampaign: boolean;
  offerCampaignData: OfferCampaignData;
  campaignDiscountAmt: number;
  promoDiscountAmount: number;
}
interface SpecialAreaZoneDetails {}
export interface FareEstimateResponseInterface {
  message: string;
  data: Datum[];
  specialAreaZoneDetails: SpecialAreaZoneDetails;
}
