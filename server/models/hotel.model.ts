import { Schema, model } from "mongoose";

const hotelSchema = new Schema(
  {
    name: { type: String, required: true },
    location: {
      city: { type: String, required: true },
      country: { type: String, required: true },
      address: { type: String, required: true },
    },
    contact: {
      email: { type: String },
      phone: { type: String },
    },
    description: { type: String },
    rooms: [
      {
        name: { type: String, required: true }, // Ex.: Standard Duplo
        description: { type: String },
        amenities: [String], // Ex.: Wi-Fi, Ar Condicionado, TV, etc.
      },
    ],
  },
  { timestamps: true, collection: "hotels" }
);

export const Hotel = model("Hotel", hotelSchema);
