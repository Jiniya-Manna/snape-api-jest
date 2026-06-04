import { driverRoutes } from "../../routes/driverRoutes";
import { apiClient } from "../../utils/axios-client";

const reviewAndRatingHeaders = (token: string) => {
  return {
    authorization: token,
    language: "en",
  };
};

const reviewAndRatingPayload = (jobId: string) => {
  return {
    bookingId: jobId,
    customerSignature: "",
    rating: 5.0,
    review: "",
  };
};

export async function reviewAndRating(driverAuthToken: string, jobId: string) {
  const reviewAndRatingResponse: { message: string } = await apiClient.post(
    driverRoutes.reviewRoute,
    reviewAndRatingPayload(jobId),
    { headers: reviewAndRatingHeaders(driverAuthToken) }
  );

  return reviewAndRatingResponse;
}
