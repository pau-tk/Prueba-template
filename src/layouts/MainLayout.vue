<template>
  <div class="min-h-screen flex bg-slate-100">
    <!-- Sidebar ya tiene su ancho definido internamente (248px) -->
    <Sidebar />
    <div class="flex-1 flex flex-col min-h-screen">
      <Topbar />
      <main class="flex-1 overflow-y-auto bg-slate-100">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from '@/components/Sidebar.vue';
import Topbar from '@/components/Topbar.vue';
</script>
