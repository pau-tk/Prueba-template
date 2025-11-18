<template>
  <aside class="h-screen bg-white border-r border-slate-200/00 flex flex-col w-[248px] shrink-0">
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
      <div
        v-for="item in mainNav"
        :key="item.label"
        class="relative"
      >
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
// Solo importamos los iconos de Tabler que usamos para UI (chevron y sidebar toggle)
import { IconChevronDown, IconLayoutSidebar } from '@/components/icons';
import AlegraLogo from '@/assets/sidebar-logo.svg';

// Importar iconos personalizados de Alegra - Estado Enabled (normal)
import IconHomeEnabled from '@/assets/Sidebar/Icons/Enabled/home.svg';
import IconIncomeEnabled from '@/assets/Sidebar/Icons/Enabled/income.svg';
import IconExpensesEnabled from '@/assets/Sidebar/Icons/Enabled/expenses.svg';
import IconContactsEnabled from '@/assets/Sidebar/Icons/Enabled/contacts.svg';
import IconStockEnabled from '@/assets/Sidebar/Icons/Enabled/stock.svg';
import IconBankEnabled from '@/assets/Sidebar/Icons/Enabled/bank.svg';
import IconAccountingEnabled from '@/assets/Sidebar/Icons/Enabled/accounting.svg';
import IconReportsEnabled from '@/assets/Sidebar/Icons/Enabled/reports.svg';
import IconSettingsEnabled from '@/assets/Sidebar/Icons/Enabled/settings.svg';
import IconRosterEnabled from '@/assets/Sidebar/Icons/Enabled/roster.svg';
import IconPOSEnabled from '@/assets/Sidebar/Icons/Enabled/POS.svg';
import IconRocketEnabled from '@/assets/Sidebar/Icons/Enabled/rocket.svg';

// Importar iconos personalizados de Alegra - Estado Pressed (activo)
import IconHomePressed from '@/assets/Sidebar/Icons/Pressed/home.svg';
import IconIncomePressed from '@/assets/Sidebar/Icons/Pressed/income.svg';
import IconExpensesPressed from '@/assets/Sidebar/Icons/Pressed/expenses.svg';
import IconContactsPressed from '@/assets/Sidebar/Icons/Pressed/contacts.svg';
import IconStockPressed from '@/assets/Sidebar/Icons/Pressed/stock.svg';
import IconBankPressed from '@/assets/Sidebar/Icons/Pressed/bank.svg';
import IconAccountingPressed from '@/assets/Sidebar/Icons/Pressed/accounting.svg';
import IconReportsPressed from '@/assets/Sidebar/Icons/Pressed/reports.svg';
import IconSettingsPressed from '@/assets/Sidebar/Icons/Pressed/settings.svg';
import IconNominaPressed from '@/assets/Sidebar/Icons/Pressed/Nomina.svg';
import IconPOSPressed from '@/assets/Sidebar/Icons/Pressed/POS.svg';
import IconRocketPressed from '@/assets/Sidebar/Icons/Pressed/rocket.svg';

// Navegación principal
const mainNav = [
  { label: 'Inicio', iconEnabled: IconHomeEnabled, iconPressed: IconHomePressed, active: true, hasDropdown: false },
  { label: 'Ingresos', iconEnabled: IconIncomeEnabled, iconPressed: IconIncomePressed, active: false, hasDropdown: true },
  { label: 'Gastos', iconEnabled: IconExpensesEnabled, iconPressed: IconExpensesPressed, active: false, hasDropdown: true },
  { label: 'Contactos', iconEnabled: IconContactsEnabled, iconPressed: IconContactsPressed, active: false, hasDropdown: true },
  { label: 'Inventario', iconEnabled: IconStockEnabled, iconPressed: IconStockPressed, active: false, hasDropdown: true },
  { label: 'Bancos', iconEnabled: IconBankEnabled, iconPressed: IconBankPressed, active: false, hasDropdown: false },
  { label: 'Contabilidad', iconEnabled: IconAccountingEnabled, iconPressed: IconAccountingPressed, active: false, hasDropdown: true },
  { label: 'Reportes', iconEnabled: IconReportsEnabled, iconPressed: IconReportsPressed, active: false, hasDropdown: false },
  { label: 'Configuración', iconEnabled: IconSettingsEnabled, iconPressed: IconSettingsPressed, active: false, hasDropdown: false },
];

// Soluciones adicionales (nota: Nómina usa "Nomina.svg" en Pressed)
const extraNav = [
  { label: 'Nómina', iconEnabled: IconRosterEnabled, iconPressed: IconNominaPressed },
  { label: 'POS', iconEnabled: IconPOSEnabled, iconPressed: IconPOSPressed },
  { label: 'Portal de clientes', iconEnabled: IconRocketEnabled, iconPressed: IconRocketPressed },
];
</script>
