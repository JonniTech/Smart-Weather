<template>
  <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-3 lg:gap-4">
    <Card class="bg-card/40 backdrop-blur-md border border-border/50 rounded-3xl shadow-lg transition-all hover:bg-accent/5" v-for="metric in metrics" :key="metric.label">
      <CardContent class="p-4 flex flex-col items-center justify-center gap-2">
        <div class="p-2 bg-primary/5 rounded-2xl group">
          <component :is="metric.icon" class="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <span class="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{{ metric.label }}</span>
        <span class="text-base font-bold tracking-tight">{{ metric.value }}</span>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Wind, Droplets, Gauge, ShieldCheck } from 'lucide-vue-next'
import { Card, CardContent } from '@/components/ui/card'
import { computed } from 'vue'

const props = defineProps<{
  weather: any
}>()

const metrics = computed(() => [
  { label: 'Wind Speed', value: `${props.weather?.wind_speed_10m || 0} km/h`, icon: Wind },
  { label: 'Humidity', value: `${props.weather?.relative_humidity_2m || 0}%`, icon: Droplets },
  { label: 'Pressure', value: `${Math.round(props.weather?.surface_pressure || 0)} hPa`, icon: Gauge },
  { label: 'UV Index', value: props.weather?.uv_index || 0, icon: ShieldCheck },
])
</script>
