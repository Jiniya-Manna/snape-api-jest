interface Coordinates {
  longitude: number;
  latitude: number;
}
interface Datum {
  _id: string;
  cityId: string;
  cityName: string;
  cityBannerImage: string;
  coordinates: Coordinates;
}
export interface CountrySelectionResponseInterface {
  message: string;
  data: Datum[];
}
