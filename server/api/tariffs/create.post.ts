import {Tariff} from "~/server/models/tariff.model";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  console.log("Creating tariff with body:", body);

  const newTariff = await Tariff.create(body);

  console.log("New tariff created:", newTariff);

  return newTariff;
});
