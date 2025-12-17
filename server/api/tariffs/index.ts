import { Tariff } from "./../../../server/models/tariff.model";

export default defineEventHandler(async (event) => {
  // console.log('event', event)
  const tariffs = await Tariff.find({}).sort({ createdAt: -1 }).limit(10).exec();
  return tariffs;
});
