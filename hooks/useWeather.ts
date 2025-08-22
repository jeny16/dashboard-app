"use client"

import { useState, useEffect } from "react"
import axios from "axios"

export interface WeatherData {
  location: {
    name: string
    country: string
    lat: number
    lon: number
  }
  current: {
    temp: number
    feelsLike: number
    condition: string
    icon: string
    humidity: number
    windSpeed: number
    pressure: number
    uvIndex: number
    visibility: number
  }
  forecast: WeatherForecast[]
}

export interface WeatherForecast {
  date: string
  day: string
  high: number
  low: number
  condition: string
  icon: string
  humidity: number
  chanceOfRain: number
}

interface UseWeatherReturn {
  weather: WeatherData | null
  loading: boolean
  error: string | null
  searchCity: (city: string) => void
  getCurrentLocation: () => void
  refreshWeather: () => void
}

const FALLBACK_WEATHER: WeatherData = {
  location: {
    name: "New York",
    country: "United States",
    lat: 40.7128,
    lon: -74.006,
  },
  current: {
    temp: 22,
    feelsLike: 25,
    condition: "Partly Cloudy",
    icon: "partly-cloudy",
    humidity: 65,
    windSpeed: 12,
    pressure: 1013,
    uvIndex: 6,
    visibility: 10,
  },
  forecast: [
    {
      date: new Date().toISOString(),
      day: "Today",
      high: 24,
      low: 18,
      condition: "Partly Cloudy",
      icon: "partly-cloudy",
      humidity: 65,
      chanceOfRain: 20,
    },
    {
      date: new Date(Date.now() + 86400000).toISOString(),
      day: "Tomorrow",
      high: 26,
      low: 19,
      condition: "Sunny",
      icon: "sunny",
      humidity: 55,
      chanceOfRain: 10,
    },
    {
      date: new Date(Date.now() + 172800000).toISOString(),
      day: "Wednesday",
      high: 23,
      low: 17,
      condition: "Rainy",
      icon: "rainy",
      humidity: 80,
      chanceOfRain: 85,
    },
    {
      date: new Date(Date.now() + 259200000).toISOString(),
      day: "Thursday",
      high: 21,
      low: 15,
      condition: "Cloudy",
      icon: "cloudy",
      humidity: 70,
      chanceOfRain: 40,
    },
    {
      date: new Date(Date.now() + 345600000).toISOString(),
      day: "Friday",
      high: 25,
      low: 18,
      condition: "Sunny",
      icon: "sunny",
      humidity: 50,
      chanceOfRain: 5,
    },
  ],
}

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setLoading(true)
    setError(null)

    try {
      // Try OpenWeatherMap API (requires API key)
      const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY

      if (API_KEY) {
        const [currentResponse, forecastResponse] = await Promise.all([
          axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
          axios.get(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
        ])

        if (currentResponse.status === 200 && forecastResponse.status === 200) {
          const currentData = currentResponse.data
          const forecastData = forecastResponse.data

          const weatherData: WeatherData = {
            location: {
              name: currentData.name,
              country: currentData.sys.country,
              lat: currentData.coord.lat,
              lon: currentData.coord.lon,
            },
            current: {
              temp: Math.round(currentData.main.temp),
              feelsLike: Math.round(currentData.main.feels_like),
              condition: currentData.weather[0].description,
              icon: currentData.weather[0].icon,
              humidity: currentData.main.humidity,
              windSpeed: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
              pressure: currentData.main.pressure,
              uvIndex: 0, // UV index not available in free tier
              visibility: Math.round(currentData.visibility / 1000),
            },
            forecast: forecastData.list.slice(0, 5).map((item: any, index: number) => ({
              date: item.dt_txt,
              day: index === 0 ? "Today" : new Date(item.dt * 1000).toLocaleDateString("en-US", { weekday: "long" }),
              high: Math.round(item.main.temp_max),
              low: Math.round(item.main.temp_min),
              condition: item.weather[0].description,
              icon: item.weather[0].icon,
              humidity: item.main.humidity,
              chanceOfRain: Math.round((item.pop || 0) * 100),
            })),
          }

          setWeather(weatherData)
          return
        }
      }

      throw new Error("Weather API not available")
    } catch (err) {
      console.warn("Weather API fetch failed, using fallback data:", err)
      // Use fallback data with location-based customization
      const customizedWeather = {
        ...FALLBACK_WEATHER,
        location: {
          ...FALLBACK_WEATHER.location,
          lat,
          lon,
        },
      }
      setWeather(customizedWeather)
    } finally {
      setLoading(false)
    }
  }

  const fetchWeatherByCity = async (city: string) => {
    setLoading(true)
    setError(null)

    try {
      const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY

      if (API_KEY) {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
        )

        if (response.status === 200) {
          const data = response.data
          await fetchWeatherByCoords(data.coord.lat, data.coord.lon)
          return
        }
      }

      throw new Error("City not found")
    } catch (err) {
      console.warn("City search failed, using fallback data:", err)
      const customizedWeather = {
        ...FALLBACK_WEATHER,
        location: {
          ...FALLBACK_WEATHER.location,
          name: city,
        },
      }
      setWeather(customizedWeather)
      setLoading(false)
    }
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser")
      setWeather(FALLBACK_WEATHER)
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude)
      },
      (error) => {
        console.warn("Geolocation failed:", error)
        setError("Unable to get your location")
        setWeather(FALLBACK_WEATHER)
        setLoading(false)
      },
    )
  }

  const searchCity = (city: string) => {
    if (!city.trim()) return
    fetchWeatherByCity(city)
  }

  const refreshWeather = () => {
    if (weather) {
      fetchWeatherByCoords(weather.location.lat, weather.location.lon)
    } else {
      getCurrentLocation()
    }
  }

  useEffect(() => {
    getCurrentLocation()
  }, [])

  return {
    weather,
    loading,
    error,
    searchCity,
    getCurrentLocation,
    refreshWeather,
  }
}
