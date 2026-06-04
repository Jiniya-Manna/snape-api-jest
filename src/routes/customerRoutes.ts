import { testEnv } from "../utils/test-env";

export const customerRoutes = {
  guestSigninRoute: "/v1/guest/signIn",
  customerSigninRoute: "/v1/signIn",
  verifyOtpRoute: "/v1/customer/verifyOtp",
  configRoute: "/v1/customer/config?backGroundFlag=0",
  logoutRoute: "/v1/customer/logout",
  emailPhoneValidateRoute: "/v1/emailPhoneValidate",
  sendOtpRoute: "/v1/customer/sendOtp",
  signupRoute: "/v1/signUp",
  fareEstimateRoute: "/v1/ride/customer/fareEstimateAll",
  viewAccountsRoute: `/v1/ride/customer/institute/user/accounts?userId=${testEnv.CUSTOMER_ID}`,
  storeCategoryRoute: `/v1/storeCategoySettings?latitude=22.5775603&cityId=${testEnv.CITY_ID}&categoryId=${testEnv.CATEGORY_ID}&longitude=88.4313772`,
  onlineVehiclesRoute:
    "/v1/vehicle/online?vehicleTypeId=&mqttTopic=MQTT-6731bf660684c6001297317d1731313510&responseIn=0&serviceType=1&supportedDeliveryType=1&latitude=22.5775603&longitude=88.4313772&etaRequired=1&rentalPackageId=",
  odrdTokenRoute: "/v1/odrd/token",
  lastDuePaymentRoute:
    "/v1/ride/customer/lastDue?paymentType=1&pickupLatitude=22.5775603&pickupLongitude=88.4313772",
  confirmPickupRoute: "/v1/ride/customer/specialPickup",
  bookRideRoute: "/v1/ride/customer/book",
  bookingDetailsRoute: (jobId: string) => {
    return `/v1/ride/customer/bookingDetails?bookingId=${jobId}&callFrom=1`;
  },
  rentalPackagesRoute: `/v1/ride/customer/rentalpackages?cityId=${testEnv.CITY_ID}&vehicleTypeId=`,
  activeRides: "/v1/ride/active?serviceType=1",
  ratableAttributes: (jobId: string) => {
    return `/v1/ride/customer/ratableAttribute?orderId=${jobId}&driverId=${testEnv.DRIVER_ID}&serviceType=1`;
  },
  customerRating: "/v1/ride/customer/rating",
  upgradeRentalPackage: "/v1/ride/customer/updatedRentalpackages",
  emergencyContactRoute: "/v1/ride/customer/emergencyContact",
  updateEmergencyContactStatusRoute: "/v1/ride/customer/emergencyContactStatus",
  getFavAddressesRoute: `/v1/address?userId=${testEnv.CUSTOMER_ID}&isRequestFrom=0`,
  addFavAddressRoute: "/v1/address",
  deleteAddressRoute: (addressId: string) => {
    return `/v1/address?addressId=${addressId}`;
  },
  viewPromoCodesRoutes: (
    customerId: string,
    cityId: string,
    countryId: string,
    categoryId: string
  ) => {
    return `/promocode/view?category_list=${categoryId}&zone_id=&service_type=2&user_id=${customerId}&cartId=ridecartId&cityId=${cityId}&is_hyperlocal=1&storeId=ride&countryId=${countryId}`;
  },
  applyPromoCodeRoute: "/v3/promotion/",
};
