export const superAdminRoutes = {
  loginRoute: "/v1/admin/login",
  driverProfileRoute: "/v1/driver/profile",
  viewDriverDocsRoute: (driverId: string) => {
    return `/v1/driver?from=0&to=1&status=9&driverId=${driverId}`;
  },
  driverDocVerificationRoute: "/v1/driver/docVerification",
  viewApprovedDriversRoute: "/v1/driver?status=1&from=0&to=20&planID=",
};
