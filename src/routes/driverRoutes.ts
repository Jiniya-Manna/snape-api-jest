import { testEnv } from "../utils/test-env";

export const driverRoutes = {
  driverSigninRoute: "/v1/driver/signIn",
  scanQRRoute: "/v1/driver/scanQrCodeToLoginToVehicle",
  driverAvailabilityRoute: "/v1/driver/availability",
  driverDetailsRoute: `/v1/token/driver?vehicleId=${testEnv.VEHICLE_ID}`,
  bookingsAssignedRoute: `/v1/ride/master/bookingsAssigned`,
  driverLogoutRoute: "/v1/driver/logout",
  driverLocationRoute: "/v1/driver/location",
  jobAcknowledgeRoute: "/v1/job/ack",
  jobRespondRoute: "/v1/job/respond",
  updateRideStatusRoute: "/v1/ride/master/bookingStatusRide",
  markAsPaidRoute: "/v1/ride/master/booking/markAsPaid",
  reviewRoute: "/v1/ride/master/reviewAndRating",
  countryRoute: "/v1/country",
  countSelectionRoute: (countryId: string) => {
    return `/v1/cities?countryId=${countryId}`;
  },
  emailValidate: "/v1/driver/emailPhoneValidate",
  imageUpload: "/v1/imageUpload",
  sendOTPRoute: "/v1/driver/sendOtp",
  driverSignupRoute: "/v1/driver/signUp/new",
  jobPendingRoute: "/v1/job/pending",
};
