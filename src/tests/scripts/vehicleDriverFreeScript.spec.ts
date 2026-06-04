import { dbConnection } from "../../utils/dbConnection";
import { deleteBooking } from "../../utils/deleteBooking";
import { makeDriverOffline } from "../../utils/driverOffline";
import { testEnv } from "../../utils/test-env";
import { makeVehicleFree } from "../../utils/vehicleFree";
import { createInterface } from "readline";

describe("Make the Driver and Vehicle Free", () => {
  const driverVehicleToBeFree = {
    [testEnv.VEHICLE_PLATE_NO_1]: testEnv.DRIVER_MOBILE,
    // [testEnv.VEHICLE_PLATE_NO_2]: testEnv.DRIVER_MOB_2,
  };
  test("Make the Driver, Vehicle Free and delete the booking if assigned", async () => {
    try {
      // Add confirmation prompt using ES6
      const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
      });

      if (testEnv.MONGO_URL.includes("@snapeeapp")) {
        // Add a more robust question handler
        const userConfirmation = await new Promise((resolve) => {
          // Make the prompt more visible
          console.log(
            "\n------------------------------------------------------"
          );
          console.log(
            "CAUTION: You are about to perform database operations in the prod instance"
          );
          console.log("------------------------------------------------------");

          rl.question(
            "Are you sure you want to free drivers, vehicles and delete bookings? (yes/no): ",
            (answer) => {
              // Explicitly flush the output
              process.stdout.write("");
              rl.close();
              resolve(answer.toLowerCase().trim());
            }
          );
        });

        // More explicit logging of what's happening
        console.log(`You entered: "${userConfirmation}"`);

        if (userConfirmation !== "yes") {
          console.log("Test operation cancelled by user.");
          return;
        }
      }

      console.log("Proceeding with database operations...");
      await dbConnection();

      for (const driverVehicle in driverVehicleToBeFree) {
        await makeVehicleFree(driverVehicle);
        await makeDriverOffline(driverVehicleToBeFree[driverVehicle]);
        await deleteBooking(driverVehicle);
      }
    } catch (error) {
      expect(error).toBe(null);
      console.log(error);
    }
  });
});
