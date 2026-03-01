<template>
  <div class="space-y-6" v-motion="{
    initial: { opacity: 0, scale: 0.95 },
    enter: { opacity: 1, scale: 1, transition: { duration: 600 } }
  }">
    <header class="flex flex-col gap-1 px-1">
      <h2 class="text-xl lg:text-3xl font-bold tracking-tight">Weather Alerts & Insights</h2>
      <p class="text-xs lg:text-sm text-muted-foreground font-medium opacity-80">Smart AI-generated guidance based on current and future conditions.</p>
    </header>

    <div v-if="store.weatherData" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="(insight, index) in store.insights" 
        :key="insight.id"
        v-motion="{
          initial: { opacity: 0, scale: 0.9 },
          enter: { opacity: 1, scale: 1, transition: { delay: index * 100 } }
        }"
        :class="['p-6 rounded-2xl border-2 flex flex-col gap-4 shadow-xl shadow-opacity-10', getBgClass(insight.type)]"
      >
        <div :class="['p-4 rounded-3xl w-fit shadow-inner', getIconBg(insight.type)]">
          <component :is="resolvedIcons[insight.icon]" class="w-10 h-10" />
        </div>
        <div class="space-y-2">
          <h3 class="text-xl lg:text-2xl font-bold tracking-tighter">{{ insight.title }}</h3>
          <p class="text-xs lg:text-sm opacity-80 leading-relaxed font-medium">{{ insight.description }}</p>
        </div>
        <div class="mt-auto pt-6 border-t border-current/5 flex items-center justify-between">
          <span class="text-[10px] font-bold uppercase tracking-widest opacity-40">Insight Status: Active</span>
          <div class="w-2 h-2 rounded-full bg-current animate-ping opacity-60"></div>
        </div>
      </div>
    </div>

    <div v-else class="flex flex-col items-center justify-center p-20 text-center">
      <BellOff class="w-16 h-16 text-muted-foreground opacity-20" />
      <h3 class="text-xl font-bold mt-4">No Active Alerts</h3>
    </div>
  </div>
</template>

<script setup lang="ts">
import { store } from '../lib/store'
import { 
  BellOff, ThermometerSun, Droplets, ThermometerSnowflake, Umbrella, 
  CloudRain, Wind, Sun, Glasses, Smile, CloudFog, Eye, Plane 
} from 'lucide-vue-next'

const resolvedIcons: Record<string, any> = {
  ThermometerSun, Droplets, ThermometerSnowflake, Umbrella, CloudRain, Wind, Sun, Glasses, Smile, CloudFog, Eye, Plane
}

const getBgClass = (type: string) => {
  switch(type) {
    case 'warning': return 'bg-red-500/5 border-red-500/20 text-red-500'
    case 'advice': return 'bg-blue-500/5 border-blue-500/20 text-blue-500'
    case 'info': return 'bg-green-500/5 border-green-500/20 text-green-500'
    case 'health': return 'bg-orange-500/5 border-orange-500/20 text-orange-500'
    case 'travel': return 'bg-purple-500/5 border-purple-500/20 text-purple-500'
    default: return 'bg-secondary/50 border-border'
  }
}

const getIconBg = (type: string) => {
  switch(type) {
    case 'warning': return 'bg-red-500/10'
    case 'advice': return 'bg-blue-500/10'
    case 'info': return 'bg-green-500/10'
    case 'health': return 'bg-orange-500/10'
    case 'travel': return 'bg-purple-500/10'
    default: return 'bg-secondary'
  }
}
</script>
