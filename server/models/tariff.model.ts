import { Schema, model, Types } from "mongoose";

const tariffSchema = new Schema(
  {
    hotelId: { type: Types.ObjectId, ref: "Hotel"},

    name: { type: String},
    description: String,

    validPeriod: {
      start: { type: Date },
      end: { type: Date },
    },

    deadlineDate: { type: Date },

    policies: {
      cancellation: String,
      payment: String,
      childPolicy: String,
    },

    roomPrices: [
      {
        roomName: { type: String,  },
        basePrice: { type: Number },
        extraBedPrice: Number,
        childPrice: Number,
      },
    ],

    isNetRate: { type: Boolean, default: true },
    markupPercentage: { type: Number, default: 0 },
    discountPercentage: { type: Number, default: 0 },
    commissionPercentage: { type: Number, default: 0 },

    supplements: [
      {
        name: { type: String},
        description: String,
        price: { type: Number, },
        mandatory: { type: Boolean, default: false },
      },
    ],

    restrictions: {
      minNights: { type: Number, default: 1 },
      maxNights: Number,
      closedOnArrival: { type: Boolean, default: false },
      closedOnDeparture: { type: Boolean, default: false },
    },

    channels: {
      b2b: { type: Boolean, default: true },
      b2c: { type: Boolean, default: true },
      ota: { type: Boolean, default: false },
      corporate: { type: Boolean, default: false },
    },
  },
  { timestamps: true, collection: "tariffs" }
);

export const Tariff = model("Tariff", tariffSchema);
