interface PaymentMode {
  cash: string;
  card: string;
  wallet: string;
}
interface Data {
  storeCategoryId: string;
  tip: boolean;
  paymentMode: PaymentMode;
  tipValues: any[];
  tipType: number;
  tipTypeText: string;
}
export interface StoreCategoryResponseInterface {
  message: string;
  data: Data;
}
