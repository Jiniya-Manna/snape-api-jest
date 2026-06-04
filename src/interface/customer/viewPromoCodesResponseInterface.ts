interface Description {
  langCode: string;
  contain: string;
}
interface Promocodefor {
  type: number;
  type_msg: string;
}
interface Datum {
  promo_id: string;
  title: string;
  code: string;
  description: Description[];
  howItWorks: Description[];
  start_time: number;
  end_time: number;
  promo_code_for: Promocodefor;
}
export interface ViewPromoCodeResponseInterface {
  message: string;
  data: Datum[];
}
