import { Hotel } from "./../../../server/models/hotel.model";

export default defineEventHandler(async (event) => {
  const hotels = await Hotel.find({}).sort({ createdAt: -1 }).limit(10).exec();
  return hotels;
});
