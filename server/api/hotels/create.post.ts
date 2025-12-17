import { Hotel } from "~/server/models/hotel.model";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  console.log("Creating hotel with body:", body);

  const newHotel = await Hotel.create(body);

  console.log("New hotel created:", newHotel);

  return newHotel;
});
