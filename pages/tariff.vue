<template>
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
    <h3 class="text-gray-400 px-6 py-6 text-xl lg:text-3xl">Tarifas</h3>
    <UButton label="Novo" @click="newTariff" />
  </div>

  <div v-if="pending">Carregando tarifas...</div>
  <div v-else-if="error">Erro ao carregar Tarifas</div>
  <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
    <TariffCard
      v-for="tariff in tariffs"
      :key="tariff._id"
      :tariff="tariff"
      @click="editTariff(tariff)"
    />
    <UModal
      :title="form.name || 'Novo tarifário'"
      Description="Editar tarifário"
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
            :schema="tariffSchema"
            :state="form"
            class="space-y-4 w-full"
            @submit="onSubmit"
          >
            <UFormField label="Nome da Tarifa" name="name" required>
              <UInput v-model="form.name" type="text" label="Nome da tarifa" />
            </UFormField>
              <UFormField label="Hotel" name="hotelId" required>
        <select
               v-model="form.hotelId"
                class="w-full border rounded px-3 py-2 bg-white dark:bg-gray-800"
             >
                <option value="">Selecione um hotel</option>
               <option
                  v-for="h in hotels || []"
                 :key="h._id"
                  :value="h._id"
                >
                  {{ h.name }} — {{ h.location?.city || '' }}
              </option>
              </select>
           </UFormField>
            <UFormField label="Descrição" name="description">
              <UTextarea v-model="form.description" class="w-full" />
            </UFormField>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UFormField
                label="Período de Validade - Início"
                name="validPeriod.start"
                required
              >
                <UInput
                  @input="onValidPeriodStartChange"
                  v-model="validPeriodStart"
                  type="date"
                />
              </UFormField>
              <UFormField
                label="Período de Validade - Fim"
                name="validPeriod.end"
                required
              >
                <UInput
                  @input="onValidPeriodEndChange"
                  v-model="validPeriodEnd"
                  type="date"
                />
              </UFormField>
            </div>

            <UFormField label="Data Limite" name="deadlineDate">
              <UInput
                @input="onDeadlineDateLocalChange"
                v-model="deadlineDateLocal"
                type="date"
              />
            </UFormField>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Políticas</h4>
              <UFormField label="Cancelamento" name="policies.cancellation">
                <UInput v-model="form.policies.cancellation" type="text" />
              </UFormField>
              <UFormField label="Pagamento" name="policies.payment">
                <UInput v-model="form.policies.payment" type="text" />
              </UFormField>
              <UFormField
                label="Política para Crianças"
                name="policies.childPolicy"
              >
                <UInput v-model="form.policies.childPolicy" type="text" />
              </UFormField>
            </div>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Preços dos Quartos</h4>
              <div
                v-for="(room, idx) in form.roomPrices"
                :key="idx"
                class="border rounded p-3 mb-3"
              >
                <UFormField
                  label="Nome do Quarto"
                  :name="`roomPrices.${idx}.roomName`"
                  required
                >
                  <UInput v-model="room.roomName" type="text" />
                </UFormField>
                <UFormField
                  label="Preço Base"
                  :name="`roomPrices.${idx}.basePrice`"
                  required
                >
                  <UInput v-model="room.basePrice" type="number" />
                </UFormField>
                <UFormField
                  label="Preço Cama Extra"
                  :name="`roomPrices.${idx}.extraBedPrice`"
                >
                  <UInput v-model="room.extraBedPrice" type="number" />
                </UFormField>
                <UFormField
                  label="Preço Criança"
                  :name="`roomPrices.${idx}.childPrice`"
                >
                  <UInput v-model="room.childPrice" type="number" />
                </UFormField>
                <UButton
                  color="error"
                  variant="ghost"
                  size="xs"
                  @click="form.roomPrices.splice(idx, 1)"
                  >Remover Quarto</UButton
                >
              </div>
              <UButton
                color="primary"
                variant="outline"
                size="sm"
                @click="
                  form.roomPrices.push({
                    roomName: '',
                    basePrice: 0,
                    extraBedPrice: 0,
                    childPrice: 0,
                  })
                "
              >
                Adicionar Quarto
              </UButton>
            </div>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Canais</h4>
              <div class="flex gap-4">
                <UCheckbox v-model="form.channels.b2b" label="B2B" />
                <UCheckbox v-model="form.channels.b2c" label="B2C" />
                <UCheckbox v-model="form.channels.ota" label="OTA" />
                <UCheckbox
                  v-model="form.channels.corporate"
                  label="Corporativo"
                />
              </div>
            </div>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Comissões e Descontos</h4>
              <UFormField label="Markup (%)" name="markupPercentage">
                <UInput v-model="form.markupPercentage" type="number" />
              </UFormField>
              <UFormField label="Desconto (%)" name="discountPercentage">
                <UInput v-model="form.discountPercentage" type="number" />
              </UFormField>
              <UFormField label="Comissão (%)" name="commissionPercentage">
                <UInput v-model="form.commissionPercentage" type="number" />
              </UFormField>
            </div>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Suplementos</h4>
              <div
                v-for="(supplement, sIdx) in form.supplements"
                :key="sIdx"
                class="border rounded p-3 mb-3"
              >
                <UFormField label="Nome" :name="`supplements.${sIdx}.name`">
                  <UInput v-model="supplement.name" type="text" />
                </UFormField>
                <UFormField
                  label="Descrição"
                  :name="`supplements.${sIdx}.description`"
                >
                  <UInput v-model="supplement.description" type="text" />
                </UFormField>
                <UFormField label="Preço" :name="`supplements.${sIdx}.price`">
                  <UInput v-model="supplement.price" type="number" />
                </UFormField>
                <UFormField
                  label="Obrigatório"
                  :name="`supplements.${sIdx}.mandatory`"
                >
                  <UCheckbox v-model="supplement.mandatory" label="Sim" />
                </UFormField>
                <UButton
                  color="error"
                  variant="ghost"
                  size="xs"
                  @click="form.supplements.splice(sIdx, 1)"
                  >Remover Suplemento</UButton
                >
              </div>
              <UButton
                color="primary"
                variant="outline"
                size="sm"
                @click="
                  form.supplements = form.supplements || [];
                  form.supplements.push({
                    name: '',
                    description: '',
                    price: 0,
                    mandatory: false,
                  });
                "
              >
                Adicionar Suplemento
              </UButton>
            </div>

            <div>
              <h4 class="font-bold text-lg mt-4 mb-2">Restrições</h4>
              <UFormField label="Noites Mínimas" name="restrictions.minNights">
                <UInput v-model="form.restrictions.minNights" type="number" />
              </UFormField>
              <UFormField label="Noites Máximas" name="restrictions.maxNights">
                <UInput v-model="form.restrictions.maxNights" type="number" />
              </UFormField>
              <UFormField
                label="Fechado na Chegada"
                name="restrictions.closedOnArrival"
              >
                <UCheckbox
                  v-model="form.restrictions.closedOnArrival"
                  label="Sim"
                />
              </UFormField>
              <UFormField
                label="Fechado na Saída"
                name="restrictions.closedOnDeparture"
              >
                <UCheckbox
                  v-model="form.restrictions.closedOnDeparture"
                  label="Sim"
                />
              </UFormField>
            </div>

            <div class="flex justify-end gap-4">
              <UButton color="neutral" @click="open = !open">Cancelar</UButton>
              <UButton color="primary" type="submit">
                {{ form._id ? "Salvar" : "Criar Tarifa" }}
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
import { useHotels } from '~/composables/useHotels'

const { hotels } = useHotels()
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
const tariffSchema = z.object({
  _id: z.string(),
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

const validate = (state: any): FormError[] => {
  const errors: FormError[] = [];
  console.log("state", state);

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

const { tariffs, pending, error, refresh, createTariff, updateTariff } =
  useTariffs();
const form = ref<Partial<Tariff>>({
  _id: "",
  hotelId: "", // Substitua pelo ID do hotel real
  name: "",
  description: "",
  validPeriod: { start: "", end: "" }, // always defined
  deadlineDate: "",
  policies: {
    cancellation: "",
    payment: "",
    childPolicy: "",
  },
  roomPrices: [
    {
      roomName: "",
      basePrice: 0,
      extraBedPrice: 0,
      childPrice: 0,
    },
  ],
  isNetRate: true,
  markupPercentage: 0,
  discountPercentage: 0,
  commissionPercentage: 0,
  supplements: [],
  restrictions: {
    minNights: 1,
    maxNights: undefined,
    closedOnArrival: false,
    closedOnDeparture: false,
  },
  channels: {
    b2b: true,
    b2c: true,
    ota: false,
    corporate: false,
  },
});

// Helper for datetime-local input formatting
function toDatetimeLocal(val: string | undefined): string {
  if (!val) return "";
  // Try to parse and format as YYYY-MM-DDTHH:MM
  return val
  // const d = new Date(val);
  // if (isNaN(d.getTime())) return "";
  // const pad = (n: number) => n.toString().padStart(2, "0");
  // return (
  //   d.getFullYear() +
  //   "-" +
  //   pad(d.getMonth() + 1) +
  //   "-" +
  //   pad(d.getDate()) 
  // );
}

const validPeriodEnd = computed({
  get() {
    return toDatetimeLocal(form.value.validPeriod?.end);
  },
  set(val: string) {
    if (!form.value.validPeriod)
      form.value.validPeriod = { start: "", end: "" };
    form.value.validPeriod.end = val;
  },
});

const deadlineDateLocal = computed({
  get() {
    return toDatetimeLocal(form.value.deadlineDate);
  },
  set(val: string) {
    form.value.deadlineDate = val;
  },
});

const validPeriodStart = computed({
  get() {
    return toDatetimeLocal(form.value.validPeriod?.start);
  },
  set(val: string) {
    if (!form.value.validPeriod)
      form.value.validPeriod = { start: "", end: "" };
    form.value.validPeriod.start = val;
  },
});

function onValidPeriodStartChange(val: string) {
  validPeriodStart.value = val;
}

function onValidPeriodEndChange(val: string) {
  validPeriodEnd.value = val;
}

function onDeadlineDateLocalChange(val: string) {
  deadlineDateLocal.value = val;
}

const open = ref(false);

watch(open, (newValue) => {
  if (!newValue) {
    form.value = {
      _id: "",
      hotelId: "default-hotel-id", // Substitua pelo ID do hotel real
      name: "",
      description: "",
      validPeriod: { start: "", end: "" },
      deadlineDate: "",
      policies: {
        cancellation: "",
        payment: "",
        childPolicy: "",
      },
      roomPrices: [
        {
          roomName: "",
          basePrice: 0,
          extraBedPrice: 0,
          childPrice: 0,
        },
      ],
      isNetRate: true,
      markupPercentage: 0,
      discountPercentage: 0,
      commissionPercentage: 0,
      supplements: [],
      restrictions: {
        minNights: 1,
        maxNights: undefined,
        closedOnArrival: false,
        closedOnDeparture: false,
      },
      channels: {
        b2b: true,
        b2c: true,
        ota: false,
        corporate: false,
      },
    };
  }
});

defineShortcuts({
  o: () => (open.value = !open.value),
});

function editTariff(tariff: any) {
  form.value = tariff;
  open.value = true;
}

function newTariff() {
  open.value = true;
}

async function createNewTariff(tariff: FormSubmitEvent<Hotel>) {
  console.log("Creating tariff:", tariff);

  try {
    const parsedTariff = tariffSchema.parse(form.value);
    console.log("Parsed tariff:", parsedTariff);
    const result = await createTariff(parsedTariff);
    console.log("Hotel created:", result);
    if (result.success) {
      toast.add({
        title: "Sucesso",
        description: "Hotel criado com sucesso!",
        color: "success",
      });

      open.value = false;
      refresh();
    }
  } catch (error) {
    console.error("create error:", error);
  }
}

async function updateSelectedTariff(tariff: any) {
  console.log("Updating tariff:", tariff);

  try {
    const parsedtariff = tariffSchema.parse(form.value);
    const result = await updateTariff(tariff.data._id, parsedtariff);
    console.log("Hotel updated:", result);
    // if (result.success) {
    //   toast.add({
    //     title: "Successo",
    //     description: "Hotel atualizado com sucesso!",
    //     color: "success",
    //   });

    //   open.value = false;
    // }
  } catch (error) {
    console.error("update error:", error);
  }
}




async function onSubmit(e: FormSubmitEvent<Tariff>) {
  // run custom validation if needed
  console.log('eeee bateu', e)
  const errors = validate(form.value);
  if (errors.length) return;
  if (form.value._id) {
    await updateSelectedTariff(e);
  } else {
    await createNewTariff(e);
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
