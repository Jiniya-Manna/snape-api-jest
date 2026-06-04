import { superAdminRoutes } from "../../routes/superAdminRoutes";
import { apiClient } from "../../utils/axios-client";

const driverDocVerificationHeaders = (token: string) => {
  return {
    Authorization: token,
    language: "en",
    currencycode: "USD",
    platform: 3,
    currencysymbol: "$",
    lan: "en",
  };
};

const driverDocVerificationPayload = (proofId: number, driverId: string) => {
  return { driverId, proofId, isVerified: 2 };
};

export async function driverDocVerification(
  adminToken: string,
  driverId: string,
  proofId: number
) {
  const driverDocVerificationResponse: { message: string } =
    await apiClient.patch(
      superAdminRoutes.driverDocVerificationRoute,
      driverDocVerificationPayload(proofId, driverId),
      {
        headers: driverDocVerificationHeaders(adminToken),
      }
    );
  return driverDocVerificationResponse;
}
