import mongoose from "mongoose";

export async function makeDriverOffline(mobile: string) {
  const driver = await mongoose.connection.db
    ?.collection("driver")
    .findOne({ mobile });

  if (driver) {
    await mongoose.connection.db
      ?.collection("driver")
      .updateOne({ mobile }, { $set: { status: 5, statusMsg: "Logged Out" } });
  }
}
