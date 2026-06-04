import mongoose from "mongoose";
import { testEnv } from "./test-env";

export async function dbConnection() {
  try {
    await mongoose.connect(testEnv.MONGO_URL, {
      serverSelectionTimeoutMS: 30000,
    });

    mongoose.connection.on("error", (err) => {
      console.error("[MongoDB] Connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("[MongoDB] Disconnected");
    });
  } catch (err) {
    console.error("[MongoDB] Error occurred when trying to connect:", err);
    process.exit(1); // Exit if the connection fails
  }
}
