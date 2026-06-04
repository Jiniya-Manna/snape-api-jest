import { UpgradeRentalPackageResponseInterface } from "../../interface/customer/upgradeRentalPackageResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const upgradeRentalPackageHeaders = (token: string) => {
  return {
    authorization: token,
    currencyCode: "INR",
    currencySymbol: "4oK5",
    language: "en",
    platform: 2,
  };
};

const upgradeRentalPackagePayload = (bookingId: string, packageId: string) => {
  return {
    bookingId,
    cityId: testEnv.CITY_ID,
    packageId,
  };
};

export async function updateRentalPackage(
  customerAuthToken: string,
  bookingId: string,
  packageId: string
) {
  const upgradeRentalPackageResponse: UpgradeRentalPackageResponseInterface =
    await apiClient.patch(
      customerRoutes.upgradeRentalPackage,
      upgradeRentalPackagePayload(bookingId, packageId),
      {
        headers: upgradeRentalPackageHeaders(customerAuthToken),
      }
    );
  return upgradeRentalPackageResponse;
}
