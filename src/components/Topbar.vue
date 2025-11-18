<template>
  <header class="fixed top-0 left-[248px] right-0 z-40 bg-white border-b border-slate-200/00 flex items-center justify-between px-6 py-2 h-14">
    <!-- Left Side -->
    <div class="flex items-center gap-4 flex-1 min-w-0">
      <!-- Plus Button -->
      <button
        class="flex items-center justify-center size-10 rounded-[10px] border border-slate-400/40 bg-white hover:bg-slate-50 transition-colors shrink-0"
        aria-label="Crear nuevo"
      >
        <SIcon :icon="IconPlus" class="size-6 text-slate-900" />
      </button>

      <!-- Search Bar -->
      <div class="relative w-[343px] shrink-0">
        <div class="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
          <SIcon :icon="IconSearch" class="size-5 text-slate-900" />
        </div>
        <input
          type="text"
          placeholder="Buscar"
          class="w-full h-10 pl-9 pr-4 rounded-[10px] border border-slate-400/40 bg-white text-base placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#30ABA9] focus:border-transparent"
        />
      </div>
    </div>

    <!-- Right Side -->
    <div class="flex items-center gap-2">
      <!-- Help Button -->
      <button
        class="flex items-center justify-center size-10 rounded-[10px] hover:bg-slate-100 transition-colors"
        aria-label="Ayuda"
      >
        <SIcon :icon="IconHelp" class="size-6 text-slate-900" />
      </button>

      <!-- Notifications Button -->
      <button
        class="flex items-center justify-center size-10 rounded-[10px] hover:bg-slate-100 transition-colors"
        aria-label="Notificaciones"
      >
        <SIcon :icon="IconBell" class="size-6 text-slate-900" />
      </button>

      <!-- Grid Apps Button -->
      <button
        class="flex items-center justify-center size-10 rounded-[10px] hover:bg-slate-100 transition-colors"
        aria-label="Aplicaciones"
      >
        <SIcon :icon="IconGridDots" class="size-6 text-slate-900" />
      </button>

      <!-- Company / User Section -->
      <div class="flex items-center gap-2 p-2 border border-slate-200/80 rounded-lg">
        <!-- Company Logo -->
        <div class="w-14 h-6 rounded bg-white overflow-hidden relative">
          <img 
            :src="CompanyLogo" 
            alt="Company Logo" 
            class="absolute inset-0 w-full h-full object-cover rounded"
          />
        </div>

        <!-- User Avatar -->
        <div class="size-6 rounded-full bg-indigo-100 border border-slate-200/45 flex items-center justify-center shrink-0">
          <span class="text-xs font-semibold text-indigo-700 leading-4">S</span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { SIcon } from '@alegradesign/smile-ui-next';
import {
  IconPlus,
  IconSearch,
  IconHelp,
  IconBell,
  IconGridDots,
} from '@/components/icons';
import CompanyLogo from '@/assets/Sidebar/Topbar/company-logo.png';
</script>
