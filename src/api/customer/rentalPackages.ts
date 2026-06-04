import { RentalPackageResponseInterface } from "../../interface/customer/rentalPackagesResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const rentalPackageHeaders = (token: string) => {
  return {
    authorization: token,
    currencycode: "INR",
    currencysymbol: "4oK5",
    language: "en",
  };
};

export async function rentalPackages(customerAuthToken: string) {
  const rentalPackageResponse: RentalPackageResponseInterface =
    await apiClient.get(customerRoutes.rentalPackagesRoute, {
      headers: rentalPackageHeaders(customerAuthToken),
    });
  return rentalPackageResponse;
}
