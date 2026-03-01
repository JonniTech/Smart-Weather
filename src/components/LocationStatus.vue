<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
import type { LocationData } from '@/composables/useGeolocation'

defineProps<{
  location: LocationData | null
  isLoading: boolean
}>()
</script>

<template>
  <div class="flex items-center gap-3">
    <div v-if="location" class="flex items-center gap-3 hidden sm:flex">
      <!-- Live Sync Badge -->
      <div v-if="!isLoading" class="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 animate-pulse-soft shadow-sm">
        <div class="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></div>
        <span class="text-[10px] font-bold text-primary uppercase tracking-widest">Live</span>
      </div>

      <div class="flex flex-col items-end border-l border-border/40 pl-3">
        <div class="flex items-center gap-1.5">
          <MapPin class="w-3.5 h-3.5 text-primary" />
          <span class="text-sm font-bold tracking-tight text-foreground">{{ location.name }}</span>
        </div>
        <span class="text-[10px] text-muted-foreground font-semibold uppercase tracking-tighter">{{ location.country }}</span>
      </div>
    </div>
    
    <div v-else-if="isLoading" class="flex items-center gap-2 hidden sm:flex animate-pulse bg-accent/20 px-3 py-1.5 rounded-xl border border-border/50">
      <div class="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
      <span class="text-xs font-bold text-muted-foreground uppercase tracking-widest">Syncing GPS</span>
    </div>
  </div>
</template>
