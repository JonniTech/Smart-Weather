<template>
  <Card 
    class="bg-card/40 backdrop-blur-md border border-border/50 overflow-hidden shadow-lg transition-all hover:shadow-primary/5"
    v-motion="{
      initial: { opacity: 0, y: 20 },
      enter: { opacity: 1, y: 0, transition: { duration: 600, delay: 600 } }
    }"
  >
    <CardHeader class="pb-0">
      <CardTitle class="text-sm font-medium text-muted-foreground">Actual vs Feels Like</CardTitle>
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
import { LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

use([CanvasRenderer, LineChart, TitleComponent, TooltipComponent, GridComponent, LegendComponent])

const props = defineProps<{
  hourly: any
}>()

const option = computed(() => {
  if (!props.hourly || !props.hourly.time) return {}
  
  const times = props.hourly.time.slice(0, 24).map((t: string) => {
    const d = new Date(t)
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })
  const actual = props.hourly.temperature_2m.slice(0, 24)
  const feels = props.hourly.apparent_temperature.slice(0, 24)

  return {
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['Actual', 'Feels Like'],
      bottom: 0,
      textStyle: { color: '#888888', fontSize: 10 },
      icon: 'circle'
    },
    grid: { left: '10%', right: '5%', bottom: '20%', top: '10%' },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: times,
      axisLabel: { color: '#888888', fontSize: 10 },
      axisLine: { lineStyle: { color: '#888888', opacity: 0.3 } }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#888888', formatter: '{value}°', fontSize: 10 },
      splitLine: { lineStyle: { color: '#888888', opacity: 0.1, type: 'dashed' } }
    },
    series: [
      {
        name: 'Actual',
        data: actual,
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 2, color: '#f97316' },
      },
      {
        name: 'Feels Like',
        data: feels,
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { width: 2, color: '#a855f7', type: 'dashed' },
      }
    ]
  }
})
</script>
