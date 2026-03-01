import { reactive } from 'vue'
import { useGeolocation } from '../composables/useGeolocation'
import { useWeather } from '../composables/useWeather'

const { location, error: geoError, isLoading: isGeoLoading, getUserLocation, searchCity: geoSearchCity } = useGeolocation()
const { weatherData, insights, isLoading: isWeatherLoading, error: weatherError } = useWeather(location)

export const store = reactive({
    location,
    weatherData,
    insights,
    isGeoLoading,
    isWeatherLoading,
    geoError,
    weatherError,
    getUserLocation,
    searchCity: geoSearchCity
})
