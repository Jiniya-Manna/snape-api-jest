import { FareEstimateResponseInterface } from "../../interface/ride/fareEstimateResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const fareEstimateHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

const fareEstimatePayload = (
  pickup: string,
  drop: string,
  dropLatLong: string,
  stopLatLong?: string,
  promoCode?: string,
  promoId?: string
) => {
  return {
    bookingService: "",
    bookingType: 1.0,
    customerId: testEnv.CUSTOMER_ID,
    drop,
    dropLatLong: dropLatLong,
    eloc: "",
    instituteUserId: "",
    packageId: "",
    payByWallet: "0",
    paymentMethod: "0",
    pickup,
    pickupLatLong: "22.5775603,88.4313772",
    promoCode: promoCode ?? "",
    promoCodeId: promoId ?? "",
    serviceType: "2",
    vehicleTypeId: "",
    waypoints: stopLatLong
      ? ["22.5775603,88.4313772", stopLatLong, dropLatLong]
      : ["22.5775603,88.4313772", dropLatLong],
  };
};

export async function fareEstimateAll(
  customerAuthToken: string,
  pickup: string,
  drop: string,
  dropLatLong: string,
  stopLatLong?: string,
  promoCode?: string,
  promoId?: string
) {
  const fareEstimateResponse: FareEstimateResponseInterface =
    await apiClient.post(
      customerRoutes.fareEstimateRoute,
      fareEstimatePayload(
        pickup,
        drop,
        dropLatLong,
        stopLatLong,
        promoCode,
        promoId
      ),
      {
        headers: fareEstimateHeaders(customerAuthToken),
      }
    );

  return fareEstimateResponse;
}
