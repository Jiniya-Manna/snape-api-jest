interface Attribute {
  attributeId: string;
  attributeName: string;
  attributeRating: number;
}
interface DriverData {
  driverName: string;
  profilePic: string;
  driverId: string;
  rating: number;
  attribute: Attribute[];
  driverReview: string;
}
interface Data {
  driverData: DriverData;
}
export interface RatableAttributeResponseInterface {
  message: string;
  data: Data;
}
