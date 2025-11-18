<template>
  <div class="flex flex-col w-full">
    <!-- Page Heading -->
    <div class="p-6 flex flex-col gap-4">
      <!-- Heading Body -->
      <div class="flex items-start w-full">
        <!-- Title and Description -->
        <div class="flex-1 flex flex-col gap-2">
          <h1 class="text-xl font-semibold text-slate-900 leading-7">[Heading title]</h1>
          <p class="text-sm text-slate-700 leading-5">Description</p>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-2 justify-end flex-1">
          <!-- Help Button -->
          <SButton
            label="Ayuda"
            size="small"
            emphasis="text"
            :icon-left="IconHelp"
          />

          <!-- More Button -->
          <SButton
            size="medium"
            emphasis="outline"
            :only-icon="IconDots"
          />

          <!-- Secondary Button -->
          <SButton
            label="Label"
            size="medium"
            emphasis="outline"
          />

          <!-- Primary Button -->
          <SButton
            label="Label"
            size="medium"
          />
        </div>
      </div>
    </div>

    <!-- Content Area -->
    <div class="flex flex-col gap-2 px-6 pb-6">
      <!-- Empty State Card -->
      <div class="bg-white border border-slate-200/20 rounded-2xl flex flex-col items-center justify-center py-[152px]">
        <div class="flex flex-col gap-6 items-center w-[375px] px-10 py-0">
          <!-- Icon -->
          <div class="size-12 flex items-center justify-center">
            <SIcon :icon="IconSquare" class="size-12 text-slate-900" />
          </div>

          <!-- Content Wrapper -->
          <div class="flex flex-col gap-6 items-start w-full">
            <!-- Text -->
            <div class="flex flex-col gap-1 items-center text-center w-full">
              <h2 class="text-lg font-semibold text-slate-900 leading-[30px]">[Title]</h2>
              <p class="text-sm text-slate-700 leading-5">[Description goes here]</p>
            </div>

            <!-- Actions -->
            <div class="flex flex-col gap-2 items-center w-full">
              <button
                class="flex items-center justify-center h-10 px-5 py-2.5 rounded-[10px] border border-slate-400/40 bg-white hover:bg-slate-50 transition-colors w-full"
              >
                <span class="text-sm font-medium text-slate-900">Label</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SIcon, SButton } from '@alegradesign/smile-ui-next';
import { IconHelp, IconDots, IconSquare } from '@/components/icons';
</script>

