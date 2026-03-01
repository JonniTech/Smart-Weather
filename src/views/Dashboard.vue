<template>
  <div class="space-y-6" v-motion="{
    initial: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0, transition: { duration: 600 } }
  }">
    <div v-if="store.weatherData" class="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
      <!-- Left Column: Overview + Main Charts -->
      <div class="lg:col-span-2 flex flex-col gap-4 lg:gap-8 min-w-0">
        <OverviewCards :weather="store.weatherData.current" :daily="store.weatherData.daily" />
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8">
          <TemperatureChart :hourly="store.weatherData.hourly" />
          <RainChart :hourly="store.weatherData.hourly" />
        </div>
      </div>
      
      <!-- Right Column: Insights + Extra Metrics -->
      <div class="flex flex-col gap-4 lg:gap-8 min-w-0">
        <InsightPanel :insights="store.insights" />
        <ExtraMetricsGrid :weather="store.weatherData.current" />
      </div>
    </div>
    
    <div v-else-if="store.isWeatherLoading" class="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
      <div class="lg:col-span-2 flex flex-col gap-4 lg:gap-8">
        <Skeleton class="h-[300px] w-full rounded-3xl" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8">
          <Skeleton class="h-64 rounded-3xl" />
          <Skeleton class="h-64 rounded-3xl" />
        </div>
      </div>
      <div class="flex flex-col gap-4 lg:gap-8">
        <Skeleton class="h-80 rounded-3xl" />
        <Skeleton class="h-64 rounded-3xl" />
      </div>
    </div>

    <div v-else class="flex flex-col items-center justify-center p-20 text-center space-y-4">
      <CloudSun class="w-16 h-16 text-muted-foreground animate-pulse" />
      <h3 class="text-xl font-bold">No Weather Data Available</h3>
      <p class="text-muted-foreground">Please allow location access or search for a city.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { store } from '../lib/store'
import OverviewCards from '../components/OverviewCards.vue'
import InsightPanel from '../components/InsightPanel.vue'
import ExtraMetricsGrid from '../components/ExtraMetricsGrid.vue'
import TemperatureChart from '../components/charts/TemperatureChart.vue'
import RainChart from '../components/charts/RainChart.vue'
import { Skeleton } from '../components/ui/skeleton'
import { CloudSun } from 'lucide-vue-next'
</script>
