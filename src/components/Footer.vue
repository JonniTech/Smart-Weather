<template>
  <footer class="mt-auto py-4 px-6 lg:px-12 border-t border-border/40 bg-card/10 backdrop-blur-sm">
    <div class="flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3 opacity-80 hover:opacity-100 transition-all group">
        <div class="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 bg-primary/10 transition-colors">
          <CloudSun class="w-5 h-5 text-primary animate-pulse-soft" />
        </div>
        <span class="text-xs font-bold tracking-widest text-foreground">SMART WEATHER ANALYTICS</span>
      </div>
      
      <div class="flex items-center gap-6">
        <div class="flex flex-col items-end">
          <span class="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Data Source</span>
          <a href="https://open-meteo.com/" target="_blank" class="text-xs font-medium hover:text-primary transition-colors">Open-Meteo API</a>
        </div>
        <div class="h-8 w-px bg-border/40 hidden md:block"></div>
        <div class="flex flex-col items-end">
          <span class="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Maintained By</span>
          <span class="text-xs font-bold text-primary tracking-wide italic">NYAGANYA</span>
        </div>
      </div>
    </div>
    
    <div class="mt-4 text-center flex flex-col items-center gap-1">
      <p class="text-[12px] text-muted-foreground leading-relaxed">
        &copy; {{ new Date().getFullYear() }} Smart Weather Analytics Dashboard. Programmed by <span class="font-bold text-foreground">NYAGANYA</span>.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CloudSun } from 'lucide-vue-next'
</script>
