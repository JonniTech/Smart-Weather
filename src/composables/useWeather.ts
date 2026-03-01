import { ref, watch } from 'vue'
import type { LocationData } from './useGeolocation'
import { generateInsights, type SmartInsight } from '../lib/weatherFormatters'

export function useWeather(locationRef: ReturnType<typeof ref<LocationData | null>>) {
  const weatherData = ref<any>(null)
  const insights = ref<SmartInsight[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetchWeather = async (loc: LocationData) => {
    if (!loc) return
    isLoading.value = true
    error.value = null

    try {
      // Extensive parameters for comprehensive dashboard metrics and charts
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,uv_index&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto`
      const res = await fetch(url)
      const data = await res.json()

      if (data.error) {
        throw new Error(data.reason || 'Failed to fetch weather data')
      }

      weatherData.value = data
      insights.value = generateInsights(data)
    } catch (err: any) {
      console.error(err)
      error.value = err.message || 'An error occurred while fetching weather.'
    } finally {
      isLoading.value = false
    }
  }

  watch(locationRef, (newLoc) => {
    if (newLoc) {
      fetchWeather(newLoc)
    }
  }, { immediate: true })

  return {
    weatherData,
    insights,
    isLoading,
    error,
    refresh: () => { if (locationRef.value) fetchWeather(locationRef.value) }
  }
}
