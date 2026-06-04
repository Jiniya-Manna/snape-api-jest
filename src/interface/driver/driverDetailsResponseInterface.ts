interface Data {
  token: string;
  createdAt: number;
  expiresAt: number;
}
export interface DriverDetailsResponseInterface {
  message: string;
  data: Data;
}
