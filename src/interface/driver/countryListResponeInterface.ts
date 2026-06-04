interface Datum {
  _id: string;
  countryName: string;
  currencySymbol: string;
  currencyShortCode: string;
  countryCode: string;
}
export interface CountryListResponse {
  message: string;
  data: Datum[];
}
