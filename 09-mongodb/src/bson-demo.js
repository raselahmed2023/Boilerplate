// Shows what BSON keeps and JSON loses. Run it with: npm run bson
import mongoose from "mongoose";

const { BSON } = mongoose.mongo;

const order = {
  _id: new BSON.ObjectId(),
  placedAt: new Date("2026-12-22T09:30:00Z"),
  weight: BSON.Decimal128.fromString("1.10"),
};

// BSON is what MongoDB stores. The types survive the trip.
const fromBson = BSON.deserialize(BSON.serialize(order));
console.log("BSON:", fromBson.placedAt instanceof Date, fromBson._id instanceof BSON.ObjectId);

// JSON has no dates, so the date comes back as text.
const fromJson = JSON.parse(JSON.stringify(order));
console.log("JSON:", fromJson.placedAt instanceof Date, typeof fromJson.placedAt);
