import mongoose from "mongoose";

export async function makeVehicleFree(plateNo: string) {
  const vehicle = await mongoose.connection.db
    ?.collection("vehicles")
    .findOne({ plateNo });

  if (vehicle) {
    await mongoose.connection.db
      ?.collection("vehicles")
      .updateOne(
        { plateNo },
        { $set: { status: 4, statusText: "Free", masterId: "" } }
      );
  }
}
