import { scanQRForVehicle } from "../../../api/driver/scanQRForVehicle";
import { driverSignin } from "../../../utils/driver-login";
import { testEnv } from "../../../utils/test-env";

describe("Vehicle and driver are from the different hubs and try to be online", () => {
  let driverAuthToken: string;

  // Driver logs in
  test("Driver Sign In", async () => {
    try {
      const driverSignIn = await driverSignin(testEnv.DRIVER_MOBILE);
      driverAuthToken = driverSignIn.data.token.accessToken;
      expect(driverSignIn.data.driverId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Scan QR to login to vehicle of a different hub
  test("Scan QR to login vehicle of a different hub", async () => {
    try {
      // Make the driver online
      await scanQRForVehicle(driverAuthToken, testEnv.VEHICLE_ID_DIFF_HUB);
    } catch (error: any) {
      console.log(error.response.data.message);
      expect(error.response.data.message).toBe(
        "This Vehicle is not available for This Hub."
      );
      expect(error).not.toBe(null);
    }
  });
});
