import { ApplyPromoCodeResponseInterface } from "../../interface/customer/applyPromoCodeResponseInterface";
import { customerRoutes } from "../../routes/customerRoutes";
import { apiClient } from "../../utils/axios-client";
import { testEnv } from "../../utils/test-env";

const applyPromoCodePayload = (
  categoryId: string,
  promoCode: string,
  promoId: string,
  fare: number
) => {
  return {
    cart_id: "ridecartId",
    Category: categoryId,
    city: "",
    city_id: testEnv.CITY_ID,
    country: "",
    country_id: testEnv.COUNTRY_ID,
    currency_details: "",
    currency_name: "INR",
    currency_symbol: "₹",
    delivery_fee: 0.0,
    email_id: testEnv.CUSTOMER_EMAIL,
    lock: 0,
    payment_method_type: 1,
    pickup_state: 0,
    products: [],
    promo_code: promoCode,
    promo_id: promoId,
    region_applied_on: "",
    service_type: 2,
    total_purchase_value: fare,
    user_id: testEnv.CUSTOMER_ID,
    wallet_state: 1,
  };
};

const applyPromoCodeHeaders = (token: string) => {
  return {
    "accept-encoding": "gzip",
    authorization: token,
    connection: "Keep-Alive",
    host: new URL(testEnv.BASE_URL).hostname,
    "user-agent": "okhttp/5.0.0-alpha.10",
  };
};

export async function applyPromoCode(
  customerAuthToken: string,
  categoryId: string,
  promoCode: string,
  promoId: string,
  fare: number
) {
  const applyPromoCodeResponse: ApplyPromoCodeResponseInterface =
    await apiClient.post(
      customerRoutes.applyPromoCodeRoute,
      applyPromoCodePayload(categoryId, promoCode, promoId, fare),
      { headers: applyPromoCodeHeaders(customerAuthToken) }
    );
  return applyPromoCodeResponse;
}
