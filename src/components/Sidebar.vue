<template>
  <aside class="fixed top-0 left-0 h-screen bg-white border-r border-slate-200/00 flex flex-col w-[248px] shrink-0 z-30">
    <!-- Sidebar Header / Logo -->
    <div class="h-14 flex items-center justify-between px-4 py-3.5 border-b border-slate-200/00">
      <img 
        :src="AlegraLogo" 
        alt="Alegra" 
        class="h-10 w-auto"
      />
      
      <!-- Collapse Menu Button -->
      <button
        class="flex items-center justify-center size-[30px] rounded-[10px] hover:bg-slate-100 transition-colors"
        aria-label="Colapsar menú"
      >
        <SIcon :icon="IconLayoutSidebar" size="24" color="#334155" />
      </button>
    </div>

    <!-- Main Navigation -->
    <nav class="flex-1 overflow-y-auto px-2 py-4 flex flex-col gap-1">
      <template v-for="(item, idx) in mainNav" :key="item.label">
        <div class="relative">
          <!-- Active Indicator (barra vertical izquierda) -->
          <div
            v-if="item.active"
            class="absolute left-0.5 top-2.5 w-0.5 h-3 bg-[#30ABA9] rounded-full"
          />
          <button
            class="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors"
            :class="[
              item.active 
                ? 'bg-slate-200/45 text-slate-900' 
                : 'text-slate-700 hover:bg-slate-200/45'
            ]"
          >
            <!-- Icono personalizado de Alegra - Cambia según estado -->
            <img 
              :src="item.active ? item.iconPressed : item.iconEnabled" 
              :alt="item.label"
              class="w-5 h-5 shrink-0 transition-opacity"
            />
            <span class="flex-1 text-left">{{ item.label }}</span>
            <SIcon 
              v-if="item.hasDropdown"
              :icon="IconChevronDown" 
              size="20"
              color="#94A3B8"
            />
          </button>
        </div>
        <!-- Separador entre 'Bandeja de entrada' y 'Cumplimiento' -->
        <div
          v-if="item.label === 'Bandeja de entrada'"
          style="display: flex; padding: var(--numbers-spacing-padding-1, 4px) 0; flex-direction: column; justify-content: center; align-items: center; align-self: stretch;"
        >
          <div style="width: 225px; height: 1px; background: #E2E8F0;"></div>
        </div>
      </template>
  

      <!-- Sección "Descubre más soluciones" -->
      <div class="mt-4 px-2">
        <p class="text-xs font-semibold text-slate-400 mb-1 tracking-wide">
          Descubre más soluciones
        </p>
      </div>

      <div
        v-for="item in extraNav"
        :key="item.label"
      >
        <button
          class="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-slate-700 hover:bg-slate-100/50 transition-colors"
        >
          <!-- Icono personalizado de Alegra -->
          <img 
            :src="item.iconEnabled" 
            :alt="item.label"
            class="w-5 h-5 shrink-0"
          />
          <span class="flex-1 text-left">{{ item.label }}</span>
        </button>
      </div>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { SIcon } from '@alegradesign/smile-ui-next';
import { IconChevronDown, IconLayoutSidebar } from '@/components/icons';
import AlegraLogo from '@/assets/sidebar-logo.svg';

// Importar iconos personalizados de Alegra - Estado Enabled (normal)
import IconUsersEnabled from '@/assets/Sidebar/Icons/Enabled/user-check.svg';
import IconTaskEnabled from '@/assets/Sidebar/Icons/Enabled/list-check.svg';
import IconCalendarEnabled from '@/assets/Sidebar/Icons/Enabled/calendar.svg';
import IconReportsEnabled from '@/assets/Sidebar/Icons/Enabled/reports.svg';
import IconRosterEnabled from '@/assets/Sidebar/Icons/Enabled/roster.svg';
import IconPOSEnabled from '@/assets/Sidebar/Icons/Enabled/POS.svg';
import IconRocketEnabled from '@/assets/Sidebar/Icons/Enabled/rocket.svg';
import IconBriefcaseEnabled from '@/assets/Sidebar/Icons/Enabled/briefcase.svg';
import IconClipboardEnabled from '@/assets/Sidebar/Icons/Enabled/clipboard-check.svg';
import IconInboxEnabled from '@/assets/Sidebar/Icons/Enabled/inbox.svg';

// Importar iconos personalizados de Alegra - Estado Pressed (activo)
import IconUsersPressed from '@/assets/Sidebar/Icons/Pressed/user-check.svg';
import IconTaskPressed from '@/assets/Sidebar/Icons/Pressed/list-check.svg';
import IconCalendarPressed from '@/assets/Sidebar/Icons/Pressed/calendar.svg';
import IconReportsPressed from '@/assets/Sidebar/Icons/Pressed/reports.svg';
import IconNominaPressed from '@/assets/Sidebar/Icons/Pressed/Nomina.svg';
import IconPOSPressed from '@/assets/Sidebar/Icons/Pressed/POS.svg';
import IconRocketPressed from '@/assets/Sidebar/Icons/Pressed/rocket.svg';
import IconBriefcasePressed from '@/assets/Sidebar/Icons/Pressed/briefcase.svg';
import IconClipboardPressed from '@/assets/Sidebar/Icons/Pressed/clipboard-check.svg';
import IconInboxPressed from '@/assets/Sidebar/Icons/Pressed/inbox.svg';

// Navegación principal
const mainNav = [
  { label: 'Espacio de trabajo', iconEnabled: IconBriefcaseEnabled, iconPressed: IconBriefcasePressed, active: true, hasDropdown: false },
  { label: 'Bandeja de entrada', iconEnabled: IconInboxEnabled, iconPressed: IconInboxPressed, active: false, hasDropdown: false },
  { label: 'Cumplimiento', iconEnabled: IconClipboardEnabled, iconPressed: IconClipboardPressed, active: false, hasDropdown: false },
  { label: 'Usuarios', iconEnabled: IconUsersEnabled, iconPressed: IconUsersPressed, active: false, hasDropdown: false },
  { label: 'Calendario', iconEnabled: IconCalendarEnabled, iconPressed: IconCalendarPressed, active: false, hasDropdown: false },
  { label: 'Gestión de tareas', iconEnabled: IconTaskEnabled, iconPressed: IconTaskPressed, active: false, hasDropdown: false },
  { label: 'Indicadores', iconEnabled: IconReportsEnabled, iconPressed: IconReportsPressed, active: false, hasDropdown: false },
];

// Soluciones adicionales (nota: Nómina usa "Nomina.svg" en Pressed)
const extraNav = [
  { label: 'Nómina', iconEnabled: IconRosterEnabled, iconPressed: IconNominaPressed },
  { label: 'POS', iconEnabled: IconPOSEnabled, iconPressed: IconPOSPressed },
  { label: 'Portal de clientes', iconEnabled: IconRocketEnabled, iconPressed: IconRocketPressed },
];
</script>
