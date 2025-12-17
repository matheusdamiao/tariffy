import { Hotel } from "~/server/models/hotel.model";

export default defineEventHandler(async (event) => {
  const { id } = getRouterParams(event);
  const body = await readBody(event);

  console.log("body", body);

  const newHotel = await Hotel.findByIdAndUpdate(id, body, { new: true });

  return newHotel;
});
