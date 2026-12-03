import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is required.");

const DEFAULT_PROVIDER_ID = "therapy-by-Kiran ";
const DEFAULT_SERVICE_ID = "general-therapy";
const TIMEZONE = "Asia/Kolkata";

await mongoose.connect(uri, { autoIndex: false });
try {
  const db = mongoose.connection.db;
  const bookings = db.collection("bookings");
  const unavailableSlots = db.collection("unavailable_slots");

  const duplicateActiveSlots = await bookings
    .aggregate([
      {
        $match: {
          bookingStatus: {
            $in: ["pending", "confirmed", "completed", "no_show"],
          },
        },
      },
      {
        $group: {
          _id: {
            providerId: {
              $ifNull: ["$providerId", DEFAULT_PROVIDER_ID],
            },
            date: "$selectedDate",
            time: "$selectedTime",
          },
          bookingIds: { $push: "$bookingId" },
          count: { $sum: 1 },
        },
      },
      { $match: { count: { $gt: 1 } } },
    ])
    .toArray();

  if (duplicateActiveSlots.length) {
    console.error(
      "Migration stopped: resolve active duplicate provider slots first:",
      duplicateActiveSlots,
    );
    process.exitCode = 1;
  } else {
    await bookings.updateMany(
      {},
      [
        {
          $set: {
            providerId: { $ifNull: ["$providerId", DEFAULT_PROVIDER_ID] },
            serviceId: { $ifNull: ["$serviceId", DEFAULT_SERVICE_ID] },
            timezone: TIMEZONE,
            selectedEndTime: { $ifNull: ["$selectedEndTime", ""] },
          },
        },
      ],
    );
    await unavailableSlots.updateMany(
      {},
      [
        {
          $set: {
            providerId: { $ifNull: ["$providerId", DEFAULT_PROVIDER_ID] },
            serviceId: { $ifNull: ["$serviceId", DEFAULT_SERVICE_ID] },
            timezone: TIMEZONE,
            endTime: { $ifNull: ["$endTime", ""] },
            reason: { $ifNull: ["$reason", ""] },
          },
        },
      ],
    );

    const bookingIndexes = await bookings.indexes();
    const legacyBookingIndex = bookingIndexes.find(
      (index) =>
        index.key?.selectedDate === 1 &&
        index.key?.selectedTime === 1 &&
        index.key?.sessionType === 1,
    );
    if (legacyBookingIndex)
      await bookings.dropIndex(legacyBookingIndex.name);

    const unavailableIndexes = await unavailableSlots.indexes();
    const legacyUnavailableIndex = unavailableIndexes.find(
      (index) =>
        index.key?.selectedDate === 1 &&
        index.key?.selectedTime === 1 &&
        index.key?.sessionType === 1 &&
        !index.key?.providerId,
    );
    if (legacyUnavailableIndex)
      await unavailableSlots.dropIndex(legacyUnavailableIndex.name);

    await bookings.createIndex(
      { providerId: 1, selectedDate: 1, selectedTime: 1 },
      {
        name: "unique_active_provider_slot",
        unique: true,
        partialFilterExpression: {
          bookingStatus: {
            $in: ["pending", "confirmed", "completed", "no_show"],
          },
        },
      },
    );
    await unavailableSlots.createIndex(
      {
        providerId: 1,
        serviceId: 1,
        selectedDate: 1,
        selectedTime: 1,
        sessionType: 1,
      },
      { name: "unique_provider_service_blocked_slot", unique: true },
    );

    await db.collection("availability_settings").updateOne(
      { providerId: DEFAULT_PROVIDER_ID, serviceId: DEFAULT_SERVICE_ID },
      {
        $set: {
          timezone: TIMEZONE,
          slotDurationMinutes: 60,
          slotIntervalMinutes: 90,
          updated_at: new Date(),
        },
        $setOnInsert: {
          sessionTypes: ["Online", "Offline"],
          workingHours: [
            { dayOfWeek: 0, enabled: false, start: "09:00", end: "20:00" },
            ...[1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({
              dayOfWeek,
              enabled: true,
              start: "09:00",
              end: "20:00",
            })),
          ],
          breaks: [],
          created_at: new Date(),
        },
      },
      { upsert: true },
    );
    console.log("Scheduling migration completed successfully.");
  }
} finally {
  await mongoose.disconnect();
}
