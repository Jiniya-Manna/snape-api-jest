import { testEnv } from "../../utils/test-env";
import { driverSignin } from "../../utils/driver-login";
import { scanQRForVehicle } from "../../api/driver/scanQRForVehicle";
import { driverAvailability } from "../../api/driver/driverAvailability";
import { driverDetails } from "../../api/driver/driverDetails";
import { bookingsAssigned } from "../../api/driver/bookingsAssigned";
import { driverLogout } from "../../api/driver/driverLogout";

describe("Driver Online flow and Offline flow", () => {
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

  //Get the driver details
  test("Get driver details", async () => {
    try {
      const driverDetailsResponse = await driverDetails(driverAuthToken);
      expect(driverDetailsResponse.data.token).not.toBe(null);
      expect(driverDetailsResponse.message).toBe("Success");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Get the bookings assigned
  test("Get the bookings assigned", async () => {
    try {
      const bookingsAssignedResponse = await bookingsAssigned(driverAuthToken);

      expect(bookingsAssignedResponse.message).toBe("Success.");
      expect(bookingsAssignedResponse.data).not.toBe(null);
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });

  // Make the driver offline
  test("Check driver availability and make him offline", async () => {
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

  // Driver logout
  test("Driver Sign Out", async () => {
    try {
      const driverSignOutResponse = await driverLogout(driverAuthToken);
      expect(driverSignOutResponse.message).toBe("Successfully Logged Out.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
