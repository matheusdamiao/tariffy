<template class="wrapper">
  <div
    class="wrapper relative flex items-center justify-center w-full h-24 px-4 lg:px-8 py-0"
  >
    <div class="absolute left-6">
      <nav class="flex items-center gap-4">
        <UButton
          icon="i-heroicons-home"
          variant="ghost"
          size="xl"
          label="Início"
          class="text-gray-300 dark:text-gray-300"
          @click="$router.push('/')"
        />
        <UButton
          icon="hugeicons:hotel-01"
          variant="ghost"
          size="xl"
          label="Hotéis"
          class="text-gray-300 dark:text-gray-300"
          @click="$router.push('/hotels')"
        />
        <UButton
          icon="hugeicons:cashback"
          variant="ghost"
          size="xl"
          label="Tarifas"
          class="text-gray-300 dark:text-gray-300"
          @click="$router.push('/tariff')"
        />
      </nav>
    </div>
    <img src="/images/logo.svg" alt="Logo" class="h-14 w-auto" />
    <button
      @click="isDark = !isDark"
      class="cursor-pointer text-2xl absolute right-6"
      :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
    >
      {{ isDark ? "🌙" : "☀️" }}
    </button>
  </div>
  <div class="flex flex-col items-center justify-center h-[200px]">
    <h1 class="text-4xl lg:text-6xl font-bold text-gray-800 dark:text-gray-200">
      Tarify
    </h1>
    <p class="mt-4 text-lg lg:text-xl text-gray-600 dark:text-gray-400">
      Sua plataforma de gestão de tarifas
    </p>
  </div>
  <div class="flex items-center w-full gap-2 px-2 py-0">
    <h3 class="text-gray-400 px-6 py-6 text-xl lg:text-3xl">Hotéis</h3>
    <UButton label="Novo" @click="newHotel" />
  </div>

  <div v-if="pending">Carregando hotéis...</div>
  <div v-else-if="error">Erro ao carregar hotéis</div>
  <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
    <UCard
      v-for="hotel in hotels"
      :key="hotel._id"
      class="cursor-pointer hover:shadow-xl transition"
    >
      <template #header>
        <h2 class="text-xl font-bold">{{ hotel.name }}</h2>
      </template>

      <p>{{ hotel.description }}</p>
      <p class="text-sm text-gray-500">
        {{ hotel.location.city }}, {{ hotel.location.country }}
      </p>
      <p class="text-sm text-gray-500" v-if="hotel.contact?.email">
        📧 {{ hotel.contact.email }}
      </p>
      <p class="text-sm text-gray-500" v-if="hotel.contact?.phone">
        📞 {{ hotel.contact.phone }}
      </p>
      <UButton
        @click="openHotel(hotel)"
        class="mt-4"
        color="primary"
        variant="subtle"
        label="Editar"
      />
    </UCard>
    <UModal
      :title="form.name || 'Novo Hotel'"
      Description="Editar Hotel"
      :close="{
        color: 'primary',
        variant: 'outline',
        class: 'rounded-full',
      }"
      class="max-w-4xl w-[90%]"
      v-model:open="open"
    >
      <template #body width="100%">
        <div class="flex flex-col gap-4">
          <UForm
            :validate="validate"
            :schema="HotelSchema"
            :state="form"
            class="space-y-4 w-full"
            @submit="updateSelectedHotel"
          >
            <UFormField label="Nome" name="name" required>
              <UInput v-model="form.name" type="text" label="Nome do hotel" />
            </UFormField>
            <UFormField label="Descrição" name="description">
              <UTextarea v-model="form.description" class="w-full" />
            </UFormField>

            <UFormField label="Cidade" name="location.city">
              <UInput v-model="form.location.city" type="text" label="Cidade" />
            </UFormField>
            <UFormField label="País" name="location.country">
              <UInput
                v-model="form.location.country"
                type="text"
                label="País"
              />
            </UFormField>
            <UFormField label="Endereço" name="location.address">
              <UInput
                v-model="form.location.address"
                type="text"
                label="Endereço"
              />
            </UFormField>

            <UFormField label="Email" name="contact.email">
              <UInput v-model="form.contact.email" type="text" label="Email" />
            </UFormField>
            <UFormField label="Telefone" name="contact.phone">
              <UInput
                v-model="form.contact.phone"
                type="text"
                label="Telefone"
              />
            </UFormField>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Quartos</h4>
              <div
                v-for="(room, idx) in form.rooms"
                :key="room._id || idx"
                class="border rounded p-3 mb-3"
              >
                <UFormField
                  label="Nome do Quarto"
                  :name="`rooms.${idx}.name`"
                  required
                >
                  <UInput v-model="room.name" type="text" />
                </UFormField>
                <UFormField
                  label="Descrição"
                  :name="`rooms.${idx}.description`"
                >
                  <UTextarea v-model="room.description" />
                </UFormField>

                <div>
                  <label class="block font-medium mb-1">Amenidades</label>
                  <div
                    v-for="(amenity, aIdx) in room.amenities"
                    :key="aIdx"
                    class="flex items-center gap-2 mb-2"
                  >
                    <UInput
                      v-model="room.amenities[aIdx]"
                      type="text"
                      placeholder="Amenidade"
                      class="flex-1"
                    />
                    <UButton
                      color="error"
                      variant="ghost"
                      size="xs"
                      @click="room.amenities.splice(aIdx, 1)"
                    >
                      Remover
                    </UButton>
                  </div>
                  <UButton
                    color="primary"
                    variant="outline"
                    size="xs"
                    @click="room.amenities.push('')"
                  >
                    Adicionar Amenidade
                  </UButton>
                </div>

                <UButton
                  color="error"
                  variant="ghost"
                  size="xs"
                  @click="form.rooms.splice(idx, 1)"
                  >Remover Quarto</UButton
                >
              </div>
              <UButton
                color="primary"
                variant="outline"
                size="sm"
                @click="
                  form.rooms.push({
                    name: '',
                    description: '',
                    amenities: [],
                  })
                "
              >
                Adicionar Quarto
              </UButton>
            </div>
            <div v-if="form._id" class="flex justify-end gap-4">
              <UButton color="neutral" @click="open = !open">Cancelar</UButton>
              <UButton color="primary" type="submit">Salvar</UButton>
            </div>
            <div v-else class="flex justify-end gap-4">
              <UButton color="neutral" @click="open = !open">Cancelar</UButton>
              <UButton
                color="primary"
                type="submit"
                @click.prevent="createNewHotel(form)"
              >
                Criar Hotel
              </UButton>
            </div>
          </UForm>
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">

definePageMeta({
  ssr: false
})

import type { NavigationMenuItem, FormSubmitEvent, FormError } from "@nuxt/ui";
import { z } from "zod";

const colorMode = useColorMode();
const isDark = computed({
  get() {
    return colorMode.value === "dark";
  },
  set(_isDark) {
    colorMode.preference = _isDark ? "dark" : "light";
  },
});

const toast = useToast();

const HotelSchema = z.object({
  _id: z.string().optional(),
  name: z.string(),
  location: z.object({
    city: z.string().optional(),
    country: z.string().optional(),
    address: z.string().optional(),
  }),
  contact: z
    .object({
      email: z.string().email().optional(),
      phone: z.string().optional(),
    })
    .optional(),
  description: z.string().optional(),
  rooms: z.array(
    z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      amenities: z.array(z.string()).optional(),
    })
  ),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

const validate = (state: any): FormError[] => {
  const errors: FormError[] = [];
  console.log("state", state);
  if (!state.rooms || state.rooms.length === 0) {
    errors.push({
      name: "rooms",
      message: "Pelo menos um quarto é obrigatório",
    });
  } else {
    state.rooms.forEach((room: any, idx: number) => {
      if (!room.name) {
        errors.push({
          name: `rooms.${idx}.name`,
          message: "Nome do quarto é obrigatório",
        });
      }
    });
  }

  if (!state.contact?.email) {
    errors.push({ name: "contact.email", message: "Email é obrigatório" });
  }
  if (!state.contact?.phone) {
    errors.push({ name: "contact.phone", message: "Telefone é obrigatório" });
  }
  if (!state.name) {
    errors.push({ name: "name", message: "Nome é obrigatório" });
  }
  if (!state.location?.city) {
    errors.push({ name: "location.city", message: "Cidade é obrigatória" });
  }
  if (!state.location?.country) {
    errors.push({ name: "location.country", message: "País é obrigatório" });
  }
  console.log("errors", errors);

  errors.forEach((err) => {
    toast.add({
      title: "Erro de validação",
      description: err.message,
      color: "error",
    });
  });
  return errors;
};

type Hotel = z.output<typeof HotelSchema>;

const { hotels, pending, error, refresh, updateHotel, createHotel } =
  await useHotels();

const form = ref<Partial<Hotel>>({
  _id: "",
  name: "",
  description: "",
  location: { city: "", country: "", address: "" },
  contact: { email: "", phone: "" },
  rooms: [
    {
      name: "",
      description: "",
      amenities: [],
    },
  ],
  createdAt: "",
  updatedAt: "",
});

const open = ref(false);

watch(open, (newValue) => {
  if (!newValue) {
    form.value = {
      _id: "",
      name: "",
      description: "",
      location: { city: "", country: "", address: "" },
      contact: { email: "", phone: "" },
      rooms: [
        {
          name: "",
          description: "",
          amenities: [],
        },
      ],
      createdAt: "",
      updatedAt: "",
    };
  }
});

defineShortcuts({
  o: () => (open.value = !open.value),
});

function openHotel(hotel: any) {
  form.value = hotel;
  open.value = true;
}

function newHotel() {
  open.value = true;
}

async function createNewHotel(hotel: FormSubmitEvent<Hotel>) {
  console.log("Creating hotel:", hotel);

  try {
    const parsedHotel = HotelSchema.parse(form.value);
    console.log("Parsed hotel:", parsedHotel);
    const result = await createHotel(parsedHotel);
    console.log("Hotel created:", result);
    if (result.success) {
      toast.add({
        title: "Sucesso",
        description: "Hotel criado com sucesso!",
        color: "success",
      });

      open.value = false;
      refresh();
      form.value = {
        name: "",
        description: "",
        location: { city: "", country: "", address: "" },
        contact: { email: "", phone: "" },
        policies: { checkin: "", checkout: "", cancellation: "" },
        rooms: [
          {
            name: "",
            description: "",
            capacity: 0,
            basePrice: 0,
            extraBedPrice: 0,
            beds: [
              {
                type: "",
                quantity: 0,
              },
            ],
            amenities: [],
            availableRooms: 0,
            childPolicy: {
              allowed: false,
              ageLimit: 0,
              price: 0,
            },
          },
        ],
      };
    }
  } catch (error) {
    console.error("create error:", error);
  }
}

async function updateSelectedHotel(hotel: FormSubmitEvent<Hotel>) {
  console.log("Updating hotel:", hotel);

  try {
    const parsedHotel = HotelSchema.parse(form.value);
    const result = await updateHotel(hotel.data._id, parsedHotel);
    console.log("Hotel updated:", result);
    if (result.success) {
      toast.add({
        title: "Successo",
        description: "Hotel atualizado com sucesso!",
        color: "success",
      });

      open.value = false;
    }
  } catch (error) {
    console.error("update error:", error);
  }
}
</script>

<style scoped>
body {
  background-color: #213038 !important;
}
.wrapper {
  background-color: #213038;
}
</style>
