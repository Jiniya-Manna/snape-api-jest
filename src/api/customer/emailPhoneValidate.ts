import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";

const emailPhoneValidateHeaders = (token: string) => {
  return {
    Authorization: token,
    currencycode: "USD",
    currencysymbol: "$",
    language: "en",
    platform: 2,
  };
};

const emailPhoneValidatePayload = (email: string) => {
  return {
    email,
    verifyType: 1,
  };
};

export async function emailPhoneValidate(authToken: string, email: string) {
  const emailPhoneValidateResponse: { message: string } = await apiClient.post(
    customerRoutes.emailPhoneValidateRoute,
    emailPhoneValidatePayload(email),
    {
      headers: emailPhoneValidateHeaders(authToken),
    }
  );
  return emailPhoneValidateResponse;
}
