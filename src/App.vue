<template>
  <div class="flex flex-col h-screen w-full bg-background text-foreground font-sans overflow-hidden">
    <div class="flex flex-1 overflow-hidden">
      <!-- Desktop Sidebar (Collapsible) -->
      <Sidebar 
        :location="store.location" 
        :is-collapsed="isSidebarCollapsed"
        @toggle="isSidebarCollapsed = !isSidebarCollapsed"
        class="hidden lg:flex" 
      />

      <!-- Main Content Area -->
      <main class="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header class="p-4 lg:p-6 pb-2 z-30 bg-background/80 backdrop-blur-md border-b border-border/10">
          <HeaderBar 
            :location="store.location" 
            :is-loading="store.isGeoLoading" 
            @search="store.searchCity" 
            @locate="store.getUserLocation"
            @open-menu="isMobileMenuOpen = true"
          />
        </header>

        <div class="flex-1 overflow-y-auto custom-scrollbar">
          <div class="max-w-7xl mx-auto w-full p-4 lg:p-8">
            <div v-if="store.geoError" class="mb-8 bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-center gap-4 text-destructive animate-pulse-soft">
              <div class="p-2 bg-destructive/20 rounded-xl">
                <AlertTriangle class="w-5 h-5 flex-shrink-0" />
              </div>
              <div class="flex flex-col">
                <span class="text-sm font-bold">Location Sync Issue</span>
                <span class="text-xs opacity-80">{{ store.geoError }}</span>
              </div>
            </div>
            <router-view />
          </div>
        </div>

        <Footer />
      </main>
    </div>

    <!-- Mobile Sidebar (Sheet) -->
    <Sheet v-model:open="isMobileMenuOpen">
      <SheetContent side="left" class="p-0 border-none w-72">
        <Sidebar 
          :location="store.location" 
          :is-collapsed="false" 
          @close="isMobileMenuOpen = false"
        />
      </SheetContent>
    </Sheet>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { AlertTriangle } from 'lucide-vue-next'
import { store } from './lib/store'
import Sidebar from './components/Sidebar.vue'
import HeaderBar from './components/HeaderBar.vue'
import Footer from './components/Footer.vue'
import { Sheet, SheetContent } from './components/ui/sheet'

const isMobileMenuOpen = ref(false)
const isSidebarCollapsed = ref(false)

onMounted(() => {
  store.getUserLocation()
})
</script>

<style scoped>
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--border);
  border-radius: 20px;
}
</style>
