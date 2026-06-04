import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const customerRatingHeaders = (token: string) => {
  return {
    authorization: token,
    ipAddress: "2",
    language: "en",
    latitude: "0.0",
    longitude: "0.0",
    platform: "192.168.68.147",
  };
};

const customerRatingPayload = (jobId: string) => {
  return {
    data: [
      {
        attributeId: "666c4f3c39677baa30005ed8",
        city: "",
        country: "",
        driverId: testEnv.DRIVER_ID,
        flowType: 1,
        orderId: jobId,
        rating: 5.0,
        reviewDescription: "",
        reviewTitle: "Timely Response",
        serviceType: 2,
      },
    ],
  };
};

export async function customerRating(customerAuthToken: string, jobId: string) {
  const customerRatingResponse: { message: string } = await apiClient.post(
    customerRoutes.customerRating,
    customerRatingPayload(jobId),
    { headers: customerRatingHeaders(customerAuthToken) }
  );
  return customerRatingResponse;
}
