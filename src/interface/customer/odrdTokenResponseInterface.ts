interface Data {
  token: string;
  createdAt: number;
  expiresAt: number;
}
export interface OdrdTokenResponseInterface {
  message: string;
  data: Data;
}
