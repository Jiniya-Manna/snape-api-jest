import { driverAvailability } from "../../../api/driver/driverAvailability";
import { scanQRForVehicle } from "../../../api/driver/scanQRForVehicle";
import { driverSignin } from "../../../utils/driver-login";
import { testEnv } from "../../../utils/test-env";

describe("One driver is online using vehicle A and another driver tries to get online with the exact vehicle", () => {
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

  // Another Driver logs in
  test("Another Driver Logs In", async () => {
    try {
      const driverSignIn = await driverSignin(testEnv.DRIVER_MOB_2);
      driverAuthToken = driverSignIn.data.token.accessToken;
      expect(driverSignIn.data.driverId).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Scan QR to login to the same vehicle
  test("Scan QR to login with the same vehicle and encounters an error", async () => {
    try {
      // Make the driver online
      await scanQRForVehicle(driverAuthToken, testEnv.VEHICLE_ID);
    } catch (error: any) {
      console.log(error.response.data.message);
      expect(error.response.data.message).toBe(
        "Vehicle is not available. Login with Other Vehicle."
      );
      expect(error).not.toBe(null);
    }
  });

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
