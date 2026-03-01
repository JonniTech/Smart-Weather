<template>
  <div class="glass-card rounded-3xl p-3 lg:p-4 transition-all duration-500 hover:shadow-primary/5">
    <div class="flex flex-col lg:flex-row items-center gap-4 lg:gap-8">
      
      <!-- Identity & Mobile/Tablet Controls -->
      <div class="flex items-center justify-between w-full lg:w-auto gap-4">
        <div class="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            @click="$emit('open-menu')"
            class="lg:hidden h-10 w-10 rounded-xl hover:bg-primary/10"
          >
            <Menu class="w-5 h-5" />
          </Button>
          <div class="flex items-center gap-3">
            <div class="p-2 bg-primary/10 rounded-xl border border-primary/20 hidden min-[400px]:flex">
              <CloudSun class="w-5 h-5 text-primary" />
            </div>
            <h1 class="text-lg font-bold tracking-tighter">Smart Weather</h1>
          </div>
        </div>

        <!-- Mobile-only tools (compact) -->
        <div class="flex lg:hidden items-center gap-2">
          <LocationStatus :location="location" :is-loading="isLoading" class="hidden sm:flex" />
          <Button 
            variant="outline" 
            size="icon" 
            class="h-10 w-10 rounded-xl border-primary/20 text-primary hover:bg-primary/10 transition-colors"
            @click="$emit('locate')"
            :disabled="isLoading"
          >
            <MapPin class="w-4 h-4" />
          </Button>
        </div>
      </div>

      <!-- Search Section (Prominent) -->
      <div class="flex-1 w-full max-w-2xl flex items-center gap-2">
        <div class="relative flex-1 group">
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search for a city..." 
            class="pl-11 h-12 bg-background/40 border-border/40 rounded-2xl focus-visible:ring-primary/20 transition-all text-sm"
            :disabled="isLoading"
            @keyup.enter="handleSearch"
          />
          <div v-if="isLoading" class="absolute right-3.5 top-1/2 -translate-y-1/2">
             <Loader2 class="w-4 h-4 animate-spin text-primary" />
          </div>
        </div>
        <Button 
          @click="handleSearch"
          :disabled="isLoading"
          size="lg"
          class="h-12 px-5 sm:px-6 rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-xs sm:text-sm font-bold"
        >
          <span class="hidden xs:inline">Search</span>
          <Search v-if="!isLoading" class="w-4 h-4 xs:ml-2" />
          <Loader2 v-else class="w-4 h-4 animate-spin xs:ml-2" />
        </Button>
      </div>

      <!-- Desktop-only Tools -->
      <div class="hidden lg:flex items-center gap-6 border-l border-border/40 pl-6">
        <LocationStatus :location="location" :is-loading="isLoading" />
        <Button 
          variant="outline" 
          size="icon" 
          class="h-11 w-11 rounded-2xl border-primary/20 text-primary hover:bg-primary/10 transition-colors shadow-sm"
          @click="$emit('locate')"
          :disabled="isLoading"
          title="Use current location"
        >
          <MapPin class="w-4 h-4" />
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search, MapPin, CloudSun, Loader2, Menu } from 'lucide-vue-next'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import LocationStatus from './LocationStatus.vue'
import type { LocationData } from '@/composables/useGeolocation'

const props = defineProps<{
  location: LocationData | null
  isLoading: boolean
}>()

const emit = defineEmits<{
  (e: 'search', city: string): void
  (e: 'locate'): void
  (e: 'open-menu'): void
}>()

const searchQuery = ref('')

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim())
    searchQuery.value = ''
  }
}
</script>
