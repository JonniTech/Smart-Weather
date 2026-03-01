<template>
  <Card class="overflow-hidden border-none shadow-lg bg-gradient-to-br from-primary/10 via-background to-secondary/20">
    <CardContent class="p-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <!-- Main Temperature Info -->
        <div class="flex flex-col items-start gap-2" v-motion="{
          initial: { opacity: 0, y: 20 },
          enter: { opacity: 1, y: 0, transition: { duration: 600 } }
        }">
          <div class="flex items-center gap-3 text-muted-foreground font-medium">
            <component :is="condition.icon" class="w-6 h-6 animate-pulse text-primary" v-if="condition.icon" />
            <span class="text-lg">{{ condition.text }}</span>
          </div>
          
          <div class="flex items-start">
            <h2 class="text-7xl font-bold tracking-tighter">
              {{ Math.round(displayTemp) }}
            </h2>
            <span class="text-4xl font-semibold mt-2 text-muted-foreground">°C</span>
          </div>
          
          <div class="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <div class="flex items-center gap-1 bg-background/50 px-3 py-1 rounded-full border">
              <Thermometer class="w-4 h-4" />
              <span>Feels like {{ Math.round(weather?.apparent_temperature || 0) }}°</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-blue-500 font-medium">↓ {{ minTemp }}°</span>
              <span class="text-red-500 font-medium">↑ {{ maxTemp }}°</span>
            </div>
          </div>
        </div>

        <!-- Animated Hero Icon matching Weather -->
        <div class="flex justify-center md:justify-end" v-motion="{
          initial: { opacity: 0, scale: 0.8 },
          enter: { 
            opacity: 1, 
            scale: 1, 
            transition: { duration: 800, delay: 200 } 
          }
        }">
            <!-- Just reuse the icon from condition mapped to a larger size -->
            <div class="relative w-48 h-48 flex items-center justify-center rounded-full bg-primary/5 shadow-inner group">
               <component 
                 :is="condition.icon" 
                 class="w-32 h-32 text-primary group-hover:scale-110 transition-transform duration-500 animate-pulse-soft" 
                 v-if="condition.icon" 
               />
            </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Thermometer } from 'lucide-vue-next'
import { Card, CardContent } from '@/components/ui/card'
import { getWeatherCondition } from '@/lib/weatherFormatters'

// Import all possible weather icons
import { 
  Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog, 
  CloudDrizzle, CloudRain, CloudSnow, CloudLightning 
} from 'lucide-vue-next'

const icons: Record<string, any> = {
  Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog,
  CloudDrizzle, CloudRain, CloudSnow, CloudLightning
}

const props = defineProps<{
  weather: any
  daily: any
}>()

const displayTemp = ref(0)

watch(() => props.weather?.temperature_2m, (newVal) => {
  if (newVal === undefined) return
  // Simple count-up/down animation
  const start = displayTemp.value
  const end = newVal
  const duration = 1000
  let startTime: number | null = null

  const animate = (currentTime: number) => {
    if (!startTime) startTime = currentTime
    const progress = Math.min((currentTime - startTime) / duration, 1)
    displayTemp.value = start + progress * (end - start)
    if (progress < 1) requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
}, { immediate: true })

const condition = computed(() => {
  if (!props.weather) return { text: 'Unknown', icon: '' }
  const c = getWeatherCondition(props.weather.weather_code, props.weather.is_day)
  return {
    text: c.text,
    icon: icons[c.icon] || Cloud
  }
})

const minTemp = computed(() => {
  if (props.daily && props.daily.temperature_2m_min) {
    return Math.round(props.daily.temperature_2m_min[0])
  }
  return '--'
})

const maxTemp = computed(() => {
  if (props.daily && props.daily.temperature_2m_max) {
    return Math.round(props.daily.temperature_2m_max[0])
  }
  return '--'
})
</script>
