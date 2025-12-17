import {Tariff} from "~/server/models/tariff.model";

export default defineEventHandler(async (event) => {
  const { id } = getRouterParams(event);
  const body = await readBody(event);

  console.log("body", body);

  const newTariff = await Tariff.findByIdAndUpdate(id, body, { new: true });

  return newTariff;
});
