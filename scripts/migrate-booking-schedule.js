import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is required.");

const apply = process.argv.includes("--apply");
const timezone = "Asia/Kolkata";
await mongoose.connect(uri, { autoIndex: false });

try {
  const db = mongoose.connection.db;
  const collections = [
    "bookings",
    "blocked_dates",
    "unavailable_slots",
    "availability_settings",
  ];
  const counts = await Promise.all(
    collections.map(async (name) => {
      const collection = db.collection(name);
      const count = await collection.countDocuments({
        timezone: { $ne: timezone },
      });
      return [name, count];
    }),
  );
  const bookings = db.collection("bookings");
  const scheduleSettingsCount = await db.collection("availability_settings").countDocuments({
    $or: [
      { slotDurationMinutes: { $ne: 60 } },
      { slotIntervalMinutes: { $ne: 90 } },
    ],
  });
  const bookingMetadataCount = await bookings.countDocuments({
    $or: [
      { sessionCategory: { $exists: false } },
      { paymentReviewStatus: { $exists: false } },
      { preferredTimeReviewStatus: { $exists: false } },
      { paymentMethod: "online", bookingStatus: "pending", holdExpiresAt: null },
    ],
  });
  console.log(`${apply ? "Applying" : "Dry run"} booking schedule migration:`,
    { timezoneChanges: Object.fromEntries(counts), scheduleSettingsCount, bookingMetadataCount });

  if (apply) {
    for (const name of collections) {
      await db.collection(name).updateMany(
        { timezone: { $ne: timezone } },
        { $set: { timezone } },
      );
    }
    await db.collection("availability_settings").updateMany(
      {},
      { $set: { slotDurationMinutes: 60, slotIntervalMinutes: 90 } },
    );
    await db.collection("bookings").updateMany(
      {},
      [
        {
          $set: {
            sessionCategory: {
              $cond: [
                { $in: ["$selectedTime", ["04:00 PM", "05:30 PM"]] },
                "offline_session",
                "online_session",
              ],
            },
            paymentReviewStatus: { $ifNull: ["$paymentReviewStatus", "none"] },
            preferredTimeReviewStatus: {
              $cond: [
                { $gt: [{ $strLenCP: { $ifNull: ["$preferredTime", ""] } }, 0] },
                { $ifNull: ["$preferredTimeReviewStatus", "pending"] },
                { $ifNull: ["$preferredTimeReviewStatus", "none"] },
              ],
            },
          },
        },
      ],
    );
    await db.collection("bookings").updateMany(
      {
        paymentMethod: "online",
        bookingStatus: "pending",
        holdExpiresAt: null,
      },
      [
        {
          $set: {
            holdExpiresAt: {
              $add: [{ $ifNull: ["$created_at", new Date()] }, 10 * 60 * 1000],
            },
          },
        },
      ],
    );
  }
} finally {
  await mongoose.disconnect();
}
