<template>
  <div class="space-y-6" v-motion="{
    initial: { opacity: 0, x: 20 },
    enter: { opacity: 1, x: 0, transition: { duration: 600 } }
  }">
    <header class="flex flex-col gap-1 px-1">
      <h2 class="text-xl lg:text-3xl font-bold tracking-tight">7-Day Forecast</h2>
      <p class="text-xs lg:text-sm text-muted-foreground font-medium opacity-80">Detailed weather analysis for the upcoming week.</p>
    </header>

    <div v-if="store.weatherData" class="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
      <WindChart :hourly="store.weatherData.hourly" />
      <ComparisonChart :hourly="store.weatherData.hourly" />
      
      <Card class="xl:col-span-2 bg-card/40 backdrop-blur border shadow-sm rounded-2xl">
        <CardHeader>
          <CardTitle>Daily Overview</CardTitle>
          <CardDescription>Predicted conditions for the next 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 lg:gap-4">
            <div 
              v-for="(time, i) in store.weatherData.daily.time" 
              :key="time"
              class="flex flex-col items-center gap-3 p-4 rounded-3xl bg-accent/10 border border-accent/20 hover:bg-accent/20 transition-all duration-300 group"
            >
              <span class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">{{ formatDate(time) }}</span>
              <component :is="getConditionIcon(store.weatherData.daily.weather_code[i])" class="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <div class="flex flex-col items-center">
                <span class="text-xl font-bold tracking-tighter">{{ Math.round(store.weatherData.daily.temperature_2m_max[i]) }}°</span>
                <span class="text-[10px] font-semibold text-muted-foreground opacity-60">{{ Math.round(store.weatherData.daily.temperature_2m_min[i]) }}°</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <div v-else class="p-10 text-center">
      <Skeleton class="h-[400px] w-full rounded-2xl" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { store } from '../lib/store'
import WindChart from '../components/charts/WindChart.vue'
import ComparisonChart from '../components/charts/ComparisonChart.vue'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Sun, Cloud, CloudRain, CloudLightning, CloudSnow, CloudFog 
} from 'lucide-vue-next'

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })
}

const getConditionIcon = (code: number) => {
  if (code === 0) return Sun
  if (code < 40) return Cloud
  if (code < 70) return CloudRain
  if (code < 80) return CloudSnow
  if (code < 100) return CloudLightning
  return CloudFog
}
</script>
