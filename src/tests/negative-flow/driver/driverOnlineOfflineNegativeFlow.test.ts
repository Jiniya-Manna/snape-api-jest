import { driverAvailability } from "../../../api/driver/driverAvailability";
import { scanQRForVehicle } from "../../../api/driver/scanQRForVehicle";
import { driverSignin } from "../../../utils/driver-login";
import { testEnv } from "../../../utils/test-env";

describe("Driver goes online with one vehicle tries to be offline with another vehicle", () => {
  let driverAuthToken: string;
  const vehicleId = testEnv.VEHICLE_ID;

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

  // Scan QR to login to vehicle and vehicle get assigned
  test("Scan QR to login vehicle", async () => {
    try {
      // Make the driver online
      const scanResponse = await scanQRForVehicle(
        driverAuthToken,
        testEnv.VEHICLE_ID
      );

      expect(scanResponse.message).toBe("Success.");
      expect(scanResponse.data.vehicleTyps[0].vehicleId).toBe(vehicleId);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Make the driver online
  test("Check driver availability and make him online", async () => {
    try {
      const driverAvailabilityResponse = await driverAvailability(
        driverAuthToken,
        3,
        testEnv.VEHICLE_ID,
        testEnv.CITY_ID,
        testEnv.STORE_ID
      );

      expect(driverAvailabilityResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Make the driver offline with a different vehicle
  test("Check driver availability and make him offline with a different vehicle", async () => {
    try {
      await driverAvailability(
        driverAuthToken,
        4,
        testEnv.VEHICLE_ID_2,
        testEnv.CITY_ID,
        testEnv.STORE_ID_2
      );
    } catch (error: any) {
      console.log(error.response.data.message);
      expect(error.response.data.message).toBe("Internal server error");
      expect(error).not.toBe(null);
    }
  });

  // Make the driver offline with the same vehicle
  test("Check driver availability and make him offline with the same vehicle", async () => {
    try {
      const driverAvailabilityResponse = await driverAvailability(
        driverAuthToken,
        4,
        testEnv.VEHICLE_ID,
        testEnv.CITY_ID,
        testEnv.STORE_ID
      );
      expect(driverAvailabilityResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
