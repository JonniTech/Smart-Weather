<template>
  <Card 
    class="bg-card/40 backdrop-blur-md border border-border/50 overflow-hidden shadow-lg transition-all hover:shadow-primary/5"
    v-motion="{
      initial: { opacity: 0, y: 20 },
      enter: { opacity: 1, y: 0, transition: { duration: 600, delay: 400 } }
    }"
  >
    <CardHeader class="pb-0">
      <CardTitle class="text-sm font-medium text-muted-foreground">Rain Probability (Next 24h)</CardTitle>
    </CardHeader>
    <CardContent class="p-0">
      <div class="h-64 w-full">
        <v-chart :option="option" autoresize />
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

use([CanvasRenderer, BarChart, TitleComponent, TooltipComponent, GridComponent])

const props = defineProps<{
  hourly: any
}>()

const option = computed(() => {
  if (!props.hourly || !props.hourly.time) return {}
  
  const times = props.hourly.time.slice(0, 24).map((t: string) => {
    const d = new Date(t)
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })
  const prob = props.hourly.precipitation_probability.slice(0, 24)

  return {
    tooltip: { trigger: 'axis', formatter: '{b}<br/><b>Chance: {c}%</b>' },
    grid: { left: '10%', right: '5%', bottom: '15%', top: '10%' },
    xAxis: {
      type: 'category',
      data: times,
      axisLabel: { color: '#888888', fontSize: 10 },
      axisLine: { lineStyle: { color: '#888888', opacity: 0.3 } }
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLabel: { color: '#888888', formatter: '{value}%', fontSize: 10 },
      splitLine: { lineStyle: { color: '#888888', opacity: 0.1, type: 'dashed' } }
    },
    series: [
      {
        data: prob,
        type: 'bar',
        itemStyle: { 
          color: '#3b82f6',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  }
})
</script>
