import { DriverDetailsResponseInterface } from "../../interface/driver/driverDetailsResponseInterface";
import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const driverOfflineHeaders = (authToken: string) => {
  return { authorization: authToken, language: "en", platform: 2 };
};

export async function driverDetails(authToken: string) {
  const driverDetailsResponse: DriverDetailsResponseInterface =
    await apiClient.get(driverRoutes.driverDetailsRoute, {
      headers: driverOfflineHeaders(authToken),
    });

  return driverDetailsResponse;
}
