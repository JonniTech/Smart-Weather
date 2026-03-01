export interface WeatherCondition {
    text: string
    icon: string
}

export function getWeatherCondition(code: number, isDay: boolean = true): WeatherCondition {
    // WMO Weather interpretation codes
    const codes: Record<number, { text: string; iconDay: string; iconNight: string }> = {
        0: { text: 'Clear sky', iconDay: 'Sun', iconNight: 'Moon' },
        1: { text: 'Mainly clear', iconDay: 'CloudSun', iconNight: 'CloudMoon' },
        2: { text: 'Partly cloudy', iconDay: 'Cloud', iconNight: 'Cloud' },
        3: { text: 'Overcast', iconDay: 'Cloud', iconNight: 'Cloud' }, // lucide 'Cloud' is a solid cloud
        45: { text: 'Fog', iconDay: 'CloudFog', iconNight: 'CloudFog' },
        48: { text: 'Depositing rime fog', iconDay: 'CloudFog', iconNight: 'CloudFog' },
        51: { text: 'Light Drizzle', iconDay: 'CloudDrizzle', iconNight: 'CloudDrizzle' },
        53: { text: 'Moderate Drizzle', iconDay: 'CloudDrizzle', iconNight: 'CloudDrizzle' },
        55: { text: 'Dense Drizzle', iconDay: 'CloudDrizzle', iconNight: 'CloudDrizzle' },
        56: { text: 'Light Freezing Drizzle', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        57: { text: 'Dense Freezing Drizzle', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        61: { text: 'Slight Rain', iconDay: 'CloudRain', iconNight: 'CloudRain' },
        63: { text: 'Moderate Rain', iconDay: 'CloudRain', iconNight: 'CloudRain' },
        65: { text: 'Heavy Rain', iconDay: 'CloudRain', iconNight: 'CloudRain' },
        66: { text: 'Light Freezing Rain', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        67: { text: 'Heavy Freezing Rain', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        71: { text: 'Slight Snow', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        73: { text: 'Moderate Snow', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        75: { text: 'Heavy Snow', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        77: { text: 'Snow Grains', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        80: { text: 'Slight Rain Showers', iconDay: 'CloudRain', iconNight: 'CloudRain' },
        81: { text: 'Moderate Rain Showers', iconDay: 'CloudRain', iconNight: 'CloudRain' },
        82: { text: 'Violent Rain Showers', iconDay: 'CloudLightning', iconNight: 'CloudLightning' },
        85: { text: 'Slight Snow Showers', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        86: { text: 'Heavy Snow Showers', iconDay: 'CloudSnow', iconNight: 'CloudSnow' },
        95: { text: 'Thunderstorm', iconDay: 'CloudLightning', iconNight: 'CloudLightning' },
        96: { text: 'Thunderstorm with Hail', iconDay: 'CloudLightning', iconNight: 'CloudLightning' },
        99: { text: 'Heavy Thunderstorm with Hail', iconDay: 'CloudLightning', iconNight: 'CloudLightning' },
    }

    const match = codes[code] || codes[0] || { text: 'Unknown', iconDay: 'Cloud', iconNight: 'Cloud' }
    return {
        text: match.text,
        icon: isDay ? match.iconDay : match.iconNight
    }
}

export interface SmartInsight {
    id: string
    title: string
    description: string
    type: 'warning' | 'info' | 'advice' | 'health' | 'travel'
    icon: string
}

export function generateInsights(weatherData: any): SmartInsight[] {
    const insights: SmartInsight[] = []
    if (!weatherData || !weatherData.current) return insights

    const current = weatherData.current
    const daily = weatherData.daily

    // Temperature Insights
    if (current.temperature_2m >= 35) {
        insights.push({
            id: 'heat_warning',
            title: 'Extreme Heat Warning',
            description: 'Temperatures are dangerously high. Stay indoors and hydrate.',
            type: 'warning',
            icon: 'ThermometerSun',
        })
    } else if (current.temperature_2m >= 30) {
        insights.push({
            id: 'heat_info',
            title: 'High Temperature',
            description: 'It is very warm today. Remember to drink plenty of water.',
            type: 'info',
            icon: 'Droplets',
        })
    } else if (current.temperature_2m <= 0) {
        insights.push({
            id: 'cold_warning',
            title: 'Freezing Conditions',
            description: 'Temperatures are below freezing. Dress warmly to prevent frostbite.',
            type: 'warning',
            icon: 'ThermometerSnowflake',
        })
    }

    // Rain Insights
    const maxRainChance = daily && daily.precipitation_probability_max && daily.precipitation_probability_max[0] ? daily.precipitation_probability_max[0] : 0
    if (current.precipitation > 0) {
        insights.push({
            id: 'rain_now',
            title: 'Currently Raining',
            description: 'Expect longer commute times and take an umbrella if heading out.',
            type: 'advice',
            icon: 'Umbrella',
        })
    } else if (maxRainChance > 60) {
        insights.push({
            id: 'rain_later',
            title: 'High Chance of Rain',
            description: `There is a ${maxRainChance}% chance of rain today. Grab an umbrella!`,
            type: 'advice',
            icon: 'CloudRain',
        })
    }

    // Wind Insights
    if (current.wind_speed_10m >= 40) {
        insights.push({
            id: 'high_wind',
            title: 'Strong Winds',
            description: 'High wind speeds detected. Secure loose outdoor objects and drive safely.',
            type: 'warning',
            icon: 'Wind',
        })
    }

    // Health & UV Insights
    const maxUv = daily && daily.uv_index_max && daily.uv_index_max[0] ? daily.uv_index_max[0] : 0
    if (maxUv >= 8) {
        insights.push({
            id: 'high_uv',
            title: 'Extreme UV Radiation',
            description: 'Limit time in the sun between 10 AM and 4 PM. Seek shade and wear protective clothing.',
            type: 'health',
            icon: 'Sun',
        })
    } else if (maxUv >= 6) {
        insights.push({
            id: 'med_uv',
            title: 'High UV Index',
            description: 'Apply SPF 30+ sunscreen every 2 hours. Wear a wide-brimmed hat.',
            type: 'health',
            icon: 'Glasses',
        })
    }

    // Humidity Health
    if (current.relative_humidity_2m > 80 && current.temperature_2m > 25) {
        insights.push({
            id: 'humidity_discomfort',
            title: 'High Humidity Alert',
            description: 'High moisture makes it feel warmer. Monitor for signs of heat exhaustion.',
            type: 'health',
            icon: 'Droplets',
        })
    }

    // Travel & Visibility
    if (current.visibility < 1000) {
        insights.push({
            id: 'low_visibility',
            title: 'Dangerous Road Visibility',
            description: 'Heavy fog or precipitation. Reduce driving speed and use low-beam headlights.',
            type: 'travel',
            icon: 'CloudFog',
        })
    } else if (current.visibility < 5000) {
        insights.push({
            id: 'mod_visibility',
            title: 'Moderate Visibility',
            description: 'Driving conditions may be slightly hazy. Maintain safe following distances.',
            type: 'travel',
            icon: 'Eye',
        })
    }

    // Travel Advice
    if (current.precipitation > 5) {
        insights.push({
            id: 'travel_rain',
            title: 'Travel Disruption',
            description: 'Heavy rain detected. Expect flight delays and hazardous road conditions.',
            type: 'travel',
            icon: 'Plane',
        })
    }

    // General fallback
    if (insights.length === 0) {
        insights.push({
            id: 'general_good',
            title: 'Optimal Conditions',
            description: 'Perfect weather for outdoor activities and travel. Enjoy your day!',
            type: 'info',
            icon: 'Smile',
        })
    }

    return insights
}
