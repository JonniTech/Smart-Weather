import { ref } from 'vue'

export interface LocationData {
  lat: number
  lon: number
  name: string
  country?: string
}

export function useGeolocation() {
  const location = ref<LocationData | null>(null)
  const error = ref<string | null>(null)
  const isLoading = ref(false)

  const reverseGeocode = async (lat: number, lon: number): Promise<{ name: string; country?: string }> => {
    try {
      const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`)
      const data = await res.json()
      return {
        name: data.city || data.locality || 'Unknown Location',
        country: data.countryName || ''
      }
    } catch (err) {
      return { name: 'Current Location' }
    }
  }

  const geocodeCity = async (city: string): Promise<LocationData | null> => {
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
      const data = await res.json()
      if (data.results && data.results.length > 0) {
        const result = data.results[0]
        return {
          lat: result.latitude,
          lon: result.longitude,
          name: result.name,
          country: result.country
        }
      }
      return null
    } catch (err) {
      console.error("Failed to geocode city", err)
      return null
    }
  }

  const getUserLocation = async () => {
    isLoading.value = true
    error.value = null

    if (!navigator.geolocation) {
      error.value = 'Geolocation is not supported by your browser.'
      isLoading.value = false
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude
        }
        const geoInfo = await reverseGeocode(coords.lat, coords.lon)
        location.value = { ...coords, ...geoInfo }
        isLoading.value = false
      },
      (err) => {
        console.warn("Geolocation denied or failed.", err)
        error.value = 'Permission denied or unable to fetch location. Using default.'
        // Fallback to default city (e.g. London)
        location.value = { lat: 51.5074, lon: -0.1278, name: 'London', country: 'United Kingdom' }
        isLoading.value = false
      }
    )
  }

  const searchCity = async (cityQuery: string) => {
    isLoading.value = true
    error.value = null
    const result = await geocodeCity(cityQuery)
    if (result) {
      location.value = result
    } else {
      error.value = `Could not find city: ${cityQuery}`
    }
    isLoading.value = false
  }

  return {
    location,
    error,
    isLoading,
    getUserLocation,
    searchCity
  }
}
