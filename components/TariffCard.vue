<template>
  <UCard class="rounded-2xl">
    <template #header>
      <div class="flex flex-row items-start justify-between space-y-0">
        <div>
          <h2 class="text-xl font-bold">{{ tariff.name }}</h2>
          <p v-if="tariff.description" class="text-sm text-gray-500">
            {{ tariff.description }}
          </p>
        </div>
        <UButton icon="i-heroicons-pencil" variant="outline" size="sm" />
      </div>
    </template>

    <div class="space-y-4">
      <div class="flex items-center gap-2 text-sm text-gray-500">
        <UIcon name="i-heroicons-calendar" class="w-4 h-4" />
        <span>
          {{ formatDate(tariff.validPeriod.start) }} -
          {{ formatDate(tariff.validPeriod.end) }}
        </span>
      </div>

      <div v-if="tariff.deadlineDate" class="text-xs text-gray-500">
        Deadline de venda: {{ formatDate(tariff.deadlineDate) }}
      </div>

      <div class="flex flex-wrap gap-2">
        <UBadge v-if="tariff.channels.b2b" color="gray" variant="soft"
          >B2B</UBadge
        >
        <UBadge v-if="tariff.channels.b2c" color="gray" variant="soft"
          >B2C</UBadge
        >
        <UBadge v-if="tariff.channels.corporate" color="gray" variant="soft"
          >Corporate</UBadge
        >
        <UBadge v-if="tariff.channels.ota" color="gray" variant="soft"
          >OTA</UBadge
        >
      </div>

      <div class="text-xs text-gray-500">
        <p v-if="tariff.policies?.cancellation">
          Cancelamento: {{ tariff.policies.cancellation }}
        </p>
        <p v-if="tariff.policies?.payment">
          Pagamento: {{ tariff.policies.payment }}
        </p>
        <p v-if="tariff.policies?.childPolicy">
          Crianças: {{ tariff.policies.childPolicy }}
        </p>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import { UCard, UBadge, UButton, UIcon } from "#components";

defineProps<{
  tariff: {
    _id: string;
    name: string;
    description?: string;
    validPeriod: { start: string; end: string };
    deadlineDate?: string;
    channels: { b2b: boolean; b2c: boolean; ota: boolean; corporate: boolean };
    policies?: {
      cancellation?: string;
      payment?: string;
      childPolicy?: string;
    };
  };
}>();

function formatDate(date: string) {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString("pt-BR");
}
</script>
