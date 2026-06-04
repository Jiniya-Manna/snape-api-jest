import { BookRideResponseInterface } from "../../interface/ride/bookRideResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const rideBookHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
    platform: 2,
  };
};
type RideBookPayloadType = {
  amount: string;
  areaPickupId: string;
  areaPickupTitle: string;
  areaZoneId: string;
  areaZoneTitle: string;
  bookingDate: string;
  bookingPreference: string;
  bookingService: string;
  bookingType: number;
  cardId: string;
  cardType: string;
  customerCountryCode: string;
  customerEmail: string;
  customerName: string;
  customerNumber: string;
  deviceId: string;
  deviceTime: string;
  deviceType: number;
  distFare: string;
  distance: string;
  dropAddress: string;
  dropArea: string;
  dropCity: string;
  dropCountry: string;
  dropLatitude: string;
  dropLongitude: string;
  dropPlaceId: string;
  dropPlaceName: string;
  dropPostalCode: string;
  dropState: string;
  dropTaggedAs: string;
  duration: string;
  dropEloc: string;
  estimateId: string;
  extraNotes: string;
  favoriteDriverId: string;
  instituteUserId: string;
  isMultiStop: boolean;
  isSomeOneElseBooking: number;
  last4: string;
  multiStops: MultiStop[];
};

type MultiStop = {
  dropAddress: string;
  dropArea: string;
  dropCity: string;
  dropCountry: string;
  dropPlaceId: string;
  dropPlaceName: string;
  dropPostalCode: string;
  dropState: string;
  dropTaggedAs: string;
};

export async function bookRide(
  rideBookPayload: RideBookPayloadType,
  customerAuthToken: string
) {
  const bookRideResponse: BookRideResponseInterface = await apiClient.post(
    customerRoutes.bookRideRoute,
    rideBookPayload,
    {
      headers: rideBookHeaders(customerAuthToken),
    }
  );

  return bookRideResponse;
}
