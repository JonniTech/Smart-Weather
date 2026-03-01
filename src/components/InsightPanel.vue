<template>
  <Card class="h-full bg-card/50 backdrop-blur border shadow-sm">
    <CardHeader>
      <CardTitle class="flex items-center gap-2">
        <Sparkles class="w-5 h-5 text-yellow-500" />
        Smart Insights
      </CardTitle>
      <CardDescription>AI-generated weather advice</CardDescription>
    </CardHeader>
    <CardContent>
      <ScrollArea class="h-80 pr-4">
        <div class="flex flex-col gap-4">
          <div 
            v-for="(insight, index) in insights" 
            :key="insight.id"
            v-motion="{
              initial: { opacity: 0, x: -20 },
              enter: { opacity: 1, x: 0, transition: { delay: index * 100 } }
            }"
            :class="['p-4 rounded-xl border flex items-start gap-3', getBgClass(insight.type)]"
          >
            <div :class="['p-2 rounded-full', getIconBg(insight.type)]">
              <component :is="resolvedIcons[insight.icon]" class="w-5 h-5" />
            </div>
            <div>
              <h4 class="font-semibold text-sm">{{ insight.title }}</h4>
              <p class="text-xs mt-1 text-muted-foreground opacity-90">{{ insight.description }}</p>
            </div>
          </div>
          
          <div v-if="insights.length === 0" class="text-center py-8 text-muted-foreground text-sm">
            No insights available.
          </div>
        </div>
      </ScrollArea>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Sparkles, ThermometerSun, Droplets, ThermometerSnowflake, Umbrella, CloudRain, Wind, Sun, Glasses, Smile, CloudFog, Eye, Plane } from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { SmartInsight } from '@/lib/weatherFormatters'

const props = defineProps<{
  insights: SmartInsight[]
}>()

const resolvedIcons: Record<string, any> = {
  ThermometerSun, Droplets, ThermometerSnowflake, Umbrella, CloudRain, Wind, Sun, Glasses, Smile, CloudFog, Eye, Plane
}

const getBgClass = (type: string) => {
  switch(type) {
    case 'warning': return 'bg-destructive/10 border-destructive/20 text-destructive dark:text-red-200'
    case 'advice': return 'bg-blue-500/10 border-blue-500/20 text-blue-900 dark:text-blue-100'
    case 'info': return 'bg-green-500/10 border-green-500/20 text-green-900 dark:text-green-100'
    case 'health': return 'bg-orange-500/10 border-orange-500/20 text-orange-900 dark:text-orange-100'
    case 'travel': return 'bg-purple-500/10 border-purple-500/20 text-purple-900 dark:text-purple-100'
    default: return 'bg-secondary border-secondary'
  }
}

const getIconBg = (type: string) => {
  switch(type) {
    case 'warning': return 'bg-destructive/20 text-destructive'
    case 'advice': return 'bg-blue-500/20 text-blue-500'
    case 'info': return 'bg-green-500/20 text-green-500'
    case 'health': return 'bg-orange-500/20 text-orange-500'
    case 'travel': return 'bg-purple-500/20 text-purple-500'
    default: return 'bg-secondary text-primary'
  }
}
</script>
