import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const updateRideStatusHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

const updateRideStatusPayload = (
  jobId: string,
  status: number,
  otpId: string,
  otpKey: string,
  stopId: string,
  stopStatus: number
) => {
  return {
    bookingId: jobId,
    [otpKey]: otpId,
    dateTime: "1741069186972",
    distance: "0.00",
    distanceDeadHead: 0.0,
    geoSparkTripId: "",
    lat: "22.5777247",
    long: "88.4315102",
    status,
    stopId,
    stopStatus,
  };
};
export async function updateRideStatus(
  driverAuthToken: string,
  jobId: string,
  rideStatus: number,
  otpId: string,
  otpKey: string,
  stopId: string = "",
  stopStatus: number = 0
) {
  const updateRideStatus: { message: string } = await apiClient.post(
    driverRoutes.updateRideStatusRoute,
    updateRideStatusPayload(
      jobId,
      rideStatus,
      otpId,
      otpKey,
      stopId,
      stopStatus
    ),
    {
      headers: updateRideStatusHeaders(driverAuthToken),
    }
  );
  return updateRideStatus;
}
