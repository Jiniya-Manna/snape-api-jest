interface Token {
  accessExpireAt: number;
  accessToken: string;
  refreshToken: string;
}
interface Data {
  token: Token;
}
export interface CustomerLogoutResponseInterface {
  message: string;
  data: Data;
}
