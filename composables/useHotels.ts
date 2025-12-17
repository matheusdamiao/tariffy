import { z } from "zod";

const HotelSchema = z.object({
  _id: z.string().optional(), // opcional para novos hotéis
  name: z.string().min(1),
  location: z.object({
    city: z.string().min(1),
    country: z.string().min(1),
    address: z.string().min(1),
  }),
  contact: z.object({
    email: z.string().email().optional(),
    phone: z.string().optional(),
  }),
  description: z.string().optional(),
  rooms: z.array(
    z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      amenities: z.array(z.string()).optional(),
      // Para o form, você pode adicionar amenitiesString como auxiliar
      amenitiesString: z.string().optional(),
    })
  ),
});

export type Hotel = z.infer<typeof HotelSchema>;

export const useHotels = () => {
  const { data, pending, error, refresh } = useAsyncData("hotels", async () => {
    const response = await $fetch("/api/hotels");
    const parsed = z.array(HotelSchema).safeParse(response);

    if (!parsed.success) {
      console.error("Erro ao validar dados dos hotéis:", parsed.error);
      throw new Error("Dados inválidos dos hotéis");
    }

    return parsed.data;
  });

  async function createHotel(payload: Partial<any>) {
    console.log("Criando hotel com payload:", payload);

    const parsed = HotelSchema.safeParse(payload);
    console.log("Parsed hotel data:", parsed);
    if (!parsed.success) {
      console.error("Erro de validação no frontend:", parsed.error);
      return { success: false, error: parsed.error.format() };
    }

    delete parsed.data._id;

    try {
      const res = await $fetch("/api/hotels/create", {
        method: "POST",
        body: parsed.data, // agora é seguro enviar
      });
      return { result: res, success: true };
    } catch (error) {
      console.error("Erro ao criar hotel:", error);
      return { success: false, error: "Erro ao criar hotel" };
    }
  }

  async function updateHotel(id: string, payload: Partial<typeof HotelSchema>) {
    try {
      const res = await $fetch(`/api/hotels/${id}`, {
        method: "PUT",
        body: payload,
      });
      return { result: res, success: true };
    } catch (error) {
      console.error("Erro ao atualizar hotel:", error);
    }
  }

  return { hotels: data, pending, error, refresh, createHotel, updateHotel };
};
