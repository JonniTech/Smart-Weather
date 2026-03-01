<template>
  <aside 
    :class="[
      'bg-card/30 backdrop-blur-xl flex flex-col h-full border-r transition-all duration-300 relative z-40',
      isCollapsed ? 'w-20' : 'w-72'
    ]"
  >
    <!-- Desktop Toggle Button -->
    <button 
      @click="$emit('toggle')"
      class="absolute -right-4 top-20 z-50 p-2 bg-primary rounded-full text-primary-foreground shadow-xl border border-primary/20 hidden lg:flex hover:scale-110 active:scale-95 transition-all duration-200"
    >
      <ChevronLeft v-if="!isCollapsed" class="w-3 h-3" />
      <ChevronRight v-else class="w-3 h-3" />
    </button>

    <div :class="['p-6 border-b flex items-center gap-3 overflow-hidden', isCollapsed ? 'justify-center' : '']">
      <div class="p-2 bg-primary rounded-xl shadow-lg shadow-primary/20 flex-shrink-0 animate-pulse-soft">
        <CloudSun class="w-6 h-6 text-primary-foreground" />
      </div>
      <h1 v-if="!isCollapsed" class="text-xl font-bold tracking-tight whitespace-nowrap">Smart Weather</h1>
    </div>

    <nav class="flex-1 p-4 space-y-2">
      <router-link 
        v-for="item in menuItems" 
        :key="item.path"
        :to="item.path"
        v-slot="{ isActive }"
        @click="$emit('close')"
      >
        <button 
          :class="[
            'w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 gap-3',
            isCollapsed ? 'justify-center' : '',
            isActive 
              ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]' 
              : 'hover:bg-accent/50 text-muted-foreground hover:text-foreground'
          ]"
          :title="isCollapsed ? item.name : ''"
        >
          <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
          <span v-if="!isCollapsed" class="whitespace-nowrap">{{ item.name }}</span>
        </button>
      </router-link>
    </nav>

    <div class="p-6 border-t mt-auto overflow-hidden">
      <div v-if="!isCollapsed" class="bg-accent/10 rounded-2xl p-4 border border-accent/20 flex flex-col gap-2">
        <div class="flex items-center gap-2">
          <MapPin class="w-4 h-4 text-primary" />
          <span class="text-xs font-semibold">{{ location?.name || 'Unknown' }}</span>
        </div>
        <p class="text-[10px] text-muted-foreground leading-relaxed">
          Analytics based on detailed meteorological data from Open-Meteo.
        </p>
      </div>
      <div v-else class="flex justify-center">
        <MapPin class="w-5 h-5 text-primary" />
      </div>
    </div>
  </aside>
</template>


<script setup lang="ts">
import { 
  LayoutDashboard, 
  CalendarDays, 
  BellRing, 
  Settings, 
  MapPin, 
  CloudSun,
  ChevronLeft,
  ChevronRight 
} from 'lucide-vue-next'
import type { LocationData } from '../composables/useGeolocation'

const props = defineProps<{
  location: LocationData | null
  isCollapsed: boolean
}>()

defineEmits<{
  (e: 'toggle'): void
  (e: 'close'): void
}>()

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: '7-Day Forecast', path: '/forecast', icon: CalendarDays },
  { name: 'Weather Alerts', path: '/alerts', icon: BellRing },
  { name: 'Settings', path: '/settings', icon: Settings },
]
</script>
