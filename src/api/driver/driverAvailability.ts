import { DriverAvailabilityResponseInterface } from "../../interface/driver/driverAvailabilityResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";
import { waitForTime } from "../../utils/waitForTime";

const onlineHeaders = (token: string) => {
  return {
    "Content-Type": "application/json; charset=UTF-8",
    Authorization: `${token}`,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

const availabilityPayload = (
  status: number,
  vehicleId: string,
  cityId: string,
  storeId: string
) => {
  return {
    batteryLevel: 98.0,
    cityId,
    dcStoreId: "",
    distanceTravelled: 0.0,
    gpsMode: "on",
    gpsStatus: "High Accuracy",
    inBooking: false,
    jobId: "",
    latitude: 22.5775375,
    locationHeading: 0.0,
    longitude: 88.4314224,
    networkBandwidth: "4",
    networkMode: "WIFI",
    odometerReading: 0.0,
    status,
    storeId,
    vehicleId,
    zoneId: "",
  };
};

export async function driverAvailability(
  driverAuthToken: string,
  onlineStatus: number,
  vehicleId: string,
  cityId: string,
  storeId: string
) {
  const driverAvailabilityResponse: DriverAvailabilityResponseInterface =
    await apiClient.patch(
      driverRoutes.driverAvailabilityRoute,
      availabilityPayload(onlineStatus, vehicleId, cityId, storeId),
      {
        headers: onlineHeaders(driverAuthToken),
      }
    );
  await waitForTime(90000);

  return driverAvailabilityResponse;
}
