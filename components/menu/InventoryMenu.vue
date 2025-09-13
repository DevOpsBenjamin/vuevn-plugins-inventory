<template>
  <div v-if="gameState.flags.showInventory === true"
    @keydown.stop.prevent="onOverlayKey"
    class="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-10 p-2 sm:p-4">
    <div class="bg-black/30 backdrop-blur-sm border border-white/20 rounded-2xl w-full max-w-6xl h-full max-h-[90cqh] flex flex-col lg:flex-row shadow-2xl overflow-hidden">
      <!-- EMPTY TO FILL LATER -->
      <!-- Close Button -->
      <button
        @click.stop.prevent="closeInventory"
          class="w-full mt-2 lg:mt-4 bg-red-600/80 hover:bg-red-600 text-white p-2 lg:p-3 rounded transition-colors text-xs sm:text-sm lg:text-base"
      >
        Close
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { gameState as useGameState } from '@generate/stores';
const gameState = useGameState();

function closeInventory() {
  gameState.flags.showInventory = false;
}

function onOverlayKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    closeInventory();
  }
}
</script>
