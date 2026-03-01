<template>
  <div class="space-y-6" v-motion="{
    initial: { opacity: 0, y: -20 },
    enter: { opacity: 1, y: 0, transition: { duration: 600 } }
  }">
    <header class="flex flex-col gap-1 px-1">
      <h2 class="text-xl lg:text-3xl font-bold tracking-tight">App Settings</h2>
      <p class="text-xs lg:text-sm text-muted-foreground font-medium opacity-80">Customize your dashboard appearance and data preferences.</p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
      <Card class="bg-card/40 backdrop-blur-xl rounded-3xl border border-border/50 shadow-lg overflow-hidden group">
        <CardHeader>
          <CardTitle class="text-xl font-bold tracking-tight">Appearance</CardTitle>
          <CardDescription>Manage the theme and visual style.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex items-center justify-between p-5 rounded-3xl bg-primary/5 border border-primary/10 group-hover:border-primary/20 transition-colors">
            <div class="flex items-center gap-3">
              <div class="p-2 bg-primary/10 rounded-xl">
                <Moon class="w-5 h-5 text-primary" />
              </div>
              <span class="text-sm font-bold tracking-tight">Dark Mode (Permanent)</span>
            </div>
            <div class="px-3 py-1 bg-primary/10 text-primary text-[10px] uppercase font-bold tracking-widest rounded-full animate-pulse-soft">
              Active
            </div>
          </div>
        </CardContent>
      </Card>

      <Card class="bg-card/40 backdrop-blur-xl rounded-3xl border border-border/50 shadow-lg group">
        <CardHeader>
          <CardTitle class="text-xl font-bold tracking-tight">About Dashboard</CardTitle>
          <CardDescription>Version and information.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="p-5 rounded-3xl bg-accent/5 border border-accent/10">
            <p class="text-sm font-bold tracking-tight">Version 1.0.0 (Premium Build)</p>
            <p class="text-xs text-muted-foreground mt-2 leading-relaxed">This dashboard uses high-fidelity meteorological datasets provided by Open-Meteo and Google Fonts (Outfit).</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Moon } from 'lucide-vue-next'
</script>
