import { z } from "zod";

export const tariffSchema = z.object({
  _id: z.string().optional(), // opcional para novas tarifas
  hotelId: z.string(),
  name: z.string(),
  description: z.string().optional(),

  validPeriod: z.object({
    start: z.string(),
    end: z.string(),
  }),

  deadlineDate: z.string().optional(),

  policies: z.object({
    cancellation: z.string().optional(),
    payment: z.string().optional(),
    childPolicy: z.string().optional(),
  }),

  roomPrices: z.array(
    z.object({
      roomName: z.string(),
      basePrice: z.number(),
      extraBedPrice: z.number().optional(),
      childPrice: z.number().optional(),
    })
  ),

  isNetRate: z.boolean().default(true),
  markupPercentage: z.number().default(0),
  discountPercentage: z.number().default(0),
  commissionPercentage: z.number().default(0),

  supplements: z
    .array(
      z.object({
        name: z.string(),
        description: z.string().optional(),
        price: z.number(),
        mandatory: z.boolean().default(false),
      })
    )
    .optional(),

  restrictions: z
    .object({
      minNights: z.number().default(1),
      maxNights: z.number().optional(),
      closedOnArrival: z.boolean().default(false),
      closedOnDeparture: z.boolean().default(false),
    })
    .optional(),

  channels: z
    .object({
      b2b: z.boolean().default(true),
      b2c: z.boolean().default(true),
      ota: z.boolean().default(false),
      corporate: z.boolean().default(false),
    })
    .optional(),
});

export type Tariff = z.infer<typeof tariffSchema>;

export const useTariffs = () => {
  const { data, pending, error, refresh } = useAsyncData("tariff", async () => {
    const response = await $fetch("/api/tariffs");
    const parsed = z.array(tariffSchema).safeParse(response);

    if (!parsed.success) {
      console.error("Erro ao validar dados das tarifas:", parsed.error);
      throw new Error("Dados inválidos dos tarifas");
    }

    return parsed.data;
  });

  async function createTariff(payload: Partial<any>) {
    console.log("Criando tarifa com payload:", payload);

    const parsed = tariffSchema.safeParse(payload);
    console.log("Parsed tariff data:", parsed);
    if (!parsed.success) {
      console.error("Erro de validação no frontend:", parsed.error);
      return { success: false, error: parsed.error.format() };
    }

    delete parsed.data._id;

    try {
      const res = await $fetch("/api/tariffs/create", {
        method: "POST",
        body: parsed.data, // agora é seguro enviar
      });
      return { result: res, success: true };
    } catch (error) {
      console.error("Erro ao criar tarifa:", error);
      return { success: false, error: "Erro ao criar tarifa" };
    }
  }

  async function updateTariff(
    id: string,
    payload: Partial<typeof tariffSchema>
  ) {
    try {
      const res = await $fetch(`/api/tariffs/${id}`, {
        method: "PUT",
        body: payload,
      });
      return { result: res, success: true };
    } catch (error) {
      console.error("Erro ao atualizar tarifa:", error);
    }
  }

  return { tariffs: data, pending, error, refresh, createTariff, updateTariff };
};
