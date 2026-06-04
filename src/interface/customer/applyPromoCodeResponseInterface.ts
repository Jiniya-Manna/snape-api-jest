interface Promodiscountdetails {
  promo_type_id: number;
  promo_type_description: string;
  promo_cash_value: number;
  promo_percentage_value: number;
  promo_max_discount: number;
}
interface Appliedon {
  applied_on_status_code: number;
  applied_on_description: string;
}
export interface ApplyPromoCodeResponseInterface {
  total_amt: number;
  price: number;
  delivery_fee: number;
  reduced_amt: number;
  promo_id: string;
  promo_name: string;
  promo_code: string;
  promo_discount_details: Promodiscountdetails;
  applied_on: Appliedon;
  message: string;
}
