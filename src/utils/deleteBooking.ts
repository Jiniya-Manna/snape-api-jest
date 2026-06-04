import mongoose from "mongoose";

export async function deleteBooking(plateNo: string) {
  const booking = await mongoose.connection.db
    ?.collection("bookings_rides")
    .findOne({
      "vehicleData.plateNo": plateNo,
      bookingStatus: { $in: [6, 7, 9] },
    });

  if (booking) {
    await mongoose.connection.db?.collection("bookings_rides").deleteOne({
      "vehicleData.plateNo": plateNo,
      bookingStatus: { $in: [6, 7, 9] },
    });
  }
}
