<template>
  <div class="flex flex-col w-full">
    <!-- Page Heading -->
    <div class="p-6 flex flex-col gap-4">
      <!-- Onboarding Steps Mejorado (Figma MCP) -->
      <div class="flex flex-col items-start w-full rounded-2xl overflow-clip bg-white shadow-sm border border-slate-200/60">
        <div class="flex items-start gap-4 w-full p-6 pb-2">
          <div class="flex-1 flex flex-col gap-1 min-w-0">
            <p class="text-base font-semibold text-slate-900 leading-7">Te damos la bienvenida al Espacio contador</p>
            <p class="text-xs font-normal text-slate-700 leading-4">Para sacarle el máximo provecho a tu Espacio de trabajo, comienza con estas acciones.</p>
          </div>
          <div class="flex items-center gap-2">
            <button class="flex items-center justify-center rounded-lg size-8 hover:bg-slate-100 transition-colors border border-slate-200/60">
              <span class="i-tabler-chevron-up text-slate-900 size-4" />
            </button>
            <button class="flex items-center justify-center rounded-lg size-8 hover:bg-slate-100 transition-colors border border-slate-200/60">
              <span class="i-tabler-x text-slate-900 size-4" />
            </button>
          </div>
        </div>
        <div class="flex gap-6 items-start w-full px-6 pb-6 pt-0">
          <!-- Step 1 -->
          <div class="bg-white border-2 border-primary-600 rounded-xl h-[156px] flex-1 flex flex-col p-4 gap-3 shadow-sm min-w-[200px] max-w-[300px]">
            <div class="flex flex-col gap-2 flex-1">
              <p class="text-sm font-semibold text-slate-700 leading-5">Añade tu primer RFC</p>
              <p class="text-xs font-normal text-slate-500 leading-4">Conecta con tus RFC y comienza a gestionar su contabilidad.</p>
            </div>
            <div class="flex items-center justify-between w-full">
              <span class="bg-slate-50 border border-slate-200/60 rounded-md px-2 py-0.5 text-xs font-medium text-slate-500">Sin completar</span>
              <button class="flex items-center justify-center rounded-lg size-8 hover:bg-primary-50 transition-colors border border-primary-100">
                <span class="i-tabler-arrow-right text-primary-600 size-4" />
              </button>
            </div>
          </div>
          <!-- Step 2 -->
          <div class="bg-white border border-slate-200/60 rounded-xl h-[156px] flex-1 flex flex-col p-4 gap-3 shadow-sm min-w-[200px] max-w-[300px]">
            <div class="flex flex-col gap-2 flex-1">
              <p class="text-sm font-semibold text-slate-700 leading-5">Invita a tu equipo</p>
              <p class="text-xs font-normal text-slate-500 leading-4">Añade usuarios, y trabajen juntos de forma organizada en tu despacho contable.</p>
            </div>
            <div class="flex items-center justify-between w-full">
              <span class="bg-slate-50 border border-slate-200/60 rounded-md px-2 py-0.5 text-xs font-medium text-slate-500">Sin completar</span>
              <button class="flex items-center justify-center rounded-lg size-8 hover:bg-primary-50 transition-colors border border-slate-200/60">
                <span class="i-tabler-arrow-right text-slate-900 size-4" />
              </button>
            </div>
          </div>
          <!-- Step 3 -->
          <div class="bg-white border border-slate-200/60 rounded-xl h-[156px] flex-1 flex flex-col p-4 gap-3 shadow-sm min-w-[200px] max-w-[300px]">
            <div class="flex flex-col gap-2 flex-1">
              <p class="text-sm font-semibold text-slate-700 leading-5">Explora el panel fiscal</p>
              <p class="text-xs font-normal text-slate-500 leading-4">Carga la e.firma y conoce la situación fiscal de tus clientes en segundos.</p>
            </div>
            <div class="flex items-center justify-between w-full">
              <span class="bg-slate-50 border border-slate-200/60 rounded-md px-2 py-0.5 text-xs font-medium text-slate-500">Sin completar</span>
              <button class="flex items-center justify-center rounded-lg size-8 hover:bg-primary-50 transition-colors border border-slate-200/60">
                <span class="i-tabler-arrow-right text-slate-900 size-4" />
              </button>
            </div>
          </div>
          <!-- Step 4 -->
          <div class="bg-white border border-slate-200/60 rounded-xl h-[156px] flex-1 flex flex-col p-4 gap-3 shadow-sm min-w-[200px] max-w-[300px]">
            <div class="flex flex-col gap-2 flex-1">
              <p class="text-sm font-semibold text-slate-700 leading-5">¡Gana beneficios! </p>
              <p class="text-xs font-normal text-slate-500 leading-4">Invita a tus RFC y Obtén beneficios exclusivos como Contador Alegra.</p>
            </div>
            <div class="flex items-center justify-between w-full">
              <span class="bg-slate-50 border border-slate-200/60 rounded-md px-2 py-0.5 text-xs font-medium text-slate-500">Sin completar</span>
              <button class="flex items-center justify-center rounded-lg size-8 hover:bg-primary-50 transition-colors border border-slate-200/60">
                <span class="i-tabler-arrow-right text-slate-900 size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <!-- Heading Body -->
      <div class="flex items-start w-full">
        <!-- Page Heading Rediseñado (Figma MCP) -->
        <div class="flex flex-1 items-start justify-between w-full">
          <div class="flex flex-col gap-2 min-w-0">
            <h1 class="text-xl font-semibold text-slate-900 leading-7">¡Buen día, Paula!</h1>
            <p class="text-sm text-slate-700 leading-5">Empieza a gestionar a tus clientes sin límites desde un solo lugar.</p>
          </div>
          <div class="flex gap-2 items-center justify-end">
            <button class="bg-white border border-slate-400/40 rounded-[10px] h-10 px-5 py-2.5 flex items-center font-medium text-sm text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap">Añadir múltiples RFC</button>
            <SButton
              label="Añadir RFC"
              size="medium"
              :icon-left="IconPlus"
              emphasis="filled"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Content Area -->
</div>

<!-- Tabla estilo Smile UI (MCP) -->
<div class="bg-white border border-slate-200/20 rounded-2xl overflow-x-auto mb-6">
  <table class="min-w-full text-sm">
    <thead>
      <tr class="bg-slate-50">
        <th class="px-4 py-3 text-left font-semibold text-slate-700">Nombre</th>
        <th class="px-4 py-3 text-left font-semibold text-slate-700">RFC</th>
        <th class="px-4 py-3 text-left font-semibold text-slate-700">Estado</th>
        <th class="px-4 py-3 text-left font-semibold text-slate-700">Acciones</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="4" class="px-4 py-16">
          <div class="flex flex-col items-center justify-center gap-6 w-full">
            <div class="size-12 flex items-center justify-center rounded-full bg-slate-100">
              <span class="i-tabler-database text-slate-400 size-8" />
            </div>
            <div class="flex flex-col gap-1 items-center text-center w-full">
              <h2 class="text-lg font-semibold text-slate-900 leading-[30px]">Aún no tienes RFCs registrados</h2>
              <p class="text-sm text-slate-700 leading-5">Cuando añadas RFCs, aparecerán aquí para que puedas gestionarlos fácilmente.</p>
            </div>
            <button class="flex items-center justify-center h-10 px-5 py-2.5 rounded-[10px] border border-slate-400/40 bg-white hover:bg-slate-50 transition-colors w-auto">
              <span class="text-sm font-medium text-slate-900">Añadir RFC</span>
            </button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
</template>

<script setup lang="ts">
import { SIcon, SButton, STable } from '@alegradesign/smile-ui-next';
import { IconDots, IconSquare, IconPlus, IconSearch } from '@/components/icons';
import { IconEdit, IconFilter, IconLoader } from '@/components/icons-table';

const columns = [
  { key: 'nombre', label: 'Nombre', minWidth: 200 },
  { key: 'rfc', label: 'RFC', minWidth: 120 },
  { key: 'estado', label: 'Estado', minWidth: 120 },
];

const rows = [
  {
    nombre: 'PAULA LEIVA Y ASOCIADOS',
    rfc: 'XAXX010101000',
    estado: 'Tu cuenta',
  },
];
</script>

