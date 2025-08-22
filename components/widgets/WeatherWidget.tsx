"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { useWeather } from "@/hooks/useWeather"
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Eye,
  Droplets,
  Wind,
  Gauge,
  MapPin,
  Search,
  RefreshCw,
  Umbrella,
} from "lucide-react"

interface WeatherWidgetProps {
  compact?: boolean
  showSearch?: boolean
}

export function WeatherWidget({ compact = false, showSearch = true }: WeatherWidgetProps) {
  const { weather, loading, error, searchCity, getCurrentLocation, refreshWeather } = useWeather()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      searchCity(searchQuery.trim())
      setSearchQuery("")
    }
  }

  const getWeatherIcon = (condition: string, size: "sm" | "md" | "lg" = "md") => {
    const iconSize = size === "sm" ? "h-4 w-4" : size === "md" ? "h-6 w-6" : "h-8 w-8"
    const iconClass = `${iconSize} text-primary`

    const conditionLower = condition.toLowerCase()

    if (conditionLower.includes("rain") || conditionLower.includes("drizzle")) {
      return <CloudRain className={iconClass} />
    }
    if (conditionLower.includes("snow")) {
      return <CloudSnow className={iconClass} />
    }
    if (conditionLower.includes("thunder") || conditionLower.includes("storm")) {
      return <CloudLightning className={iconClass} />
    }
    if (conditionLower.includes("cloud")) {
      return <Cloud className={iconClass} />
    }
    if (conditionLower.includes("clear") || conditionLower.includes("sunny")) {
      return <Sun className={iconClass} />
    }

    return <Cloud className={iconClass} />
  }

  const getTemperatureColor = (temp: number) => {
    if (temp >= 30) return "text-red-500"
    if (temp >= 20) return "text-orange-500"
    if (temp >= 10) return "text-yellow-500"
    if (temp >= 0) return "text-blue-500"
    return "text-cyan-500"
  }

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Weather</CardTitle>
          <Cloud className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-3 w-20" />
            </div>
          ) : weather ? (
            <div>
              <div className={`text-2xl font-bold ${getTemperatureColor(weather.current.temp)}`}>
                {weather.current.temp}°C
              </div>
              <p className="text-xs text-muted-foreground">{weather.current.condition}</p>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">No data</div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Cloud className="h-5 w-5 text-primary" />
              Weather Forecast
            </CardTitle>
            <CardDescription>Current weather and 5-day forecast</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={getCurrentLocation} disabled={loading}>
              <MapPin className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={refreshWeather} disabled={loading}>
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>

        {showSearch && (
          <form onSubmit={handleSearch} className="flex gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
            <Button type="submit" disabled={loading || !searchQuery.trim()}>
              Search
            </Button>
          </form>
        )}
      </CardHeader>

      <CardContent>
        {error && (
          <div className="text-center py-8">
            <p className="text-destructive mb-2">{error}</p>
            <Button variant="outline" onClick={getCurrentLocation}>
              Try Again
            </Button>
          </div>
        )}

        {loading ? (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Skeleton className="h-16 w-16 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          </div>
        ) : weather ? (
          <div className="space-y-6">
            {/* Current Weather */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                  {getWeatherIcon(weather.current.condition, "lg")}
                </div>
                <div>
                  <div className={`text-3xl font-bold ${getTemperatureColor(weather.current.temp)}`}>
                    {weather.current.temp}°C
                  </div>
                  <p className="text-sm text-muted-foreground">Feels like {weather.current.feelsLike}°C</p>
                  <p className="text-sm font-medium capitalize">{weather.current.condition}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                  <MapPin className="h-3 w-3" />
                  <span>{weather.location.name}</span>
                </div>
                <p className="text-xs text-muted-foreground">{weather.location.country}</p>
              </div>
            </div>

            {/* Weather Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border">
                <Droplets className="h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Humidity</p>
                  <p className="text-sm font-medium">{weather.current.humidity}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border">
                <Wind className="h-4 w-4 text-green-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Wind</p>
                  <p className="text-sm font-medium">{weather.current.windSpeed} km/h</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border">
                <Gauge className="h-4 w-4 text-purple-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Pressure</p>
                  <p className="text-sm font-medium">{weather.current.pressure} hPa</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card border">
                <Eye className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Visibility</p>
                  <p className="text-sm font-medium">{weather.current.visibility} km</p>
                </div>
              </div>
            </div>

            {/* 5-Day Forecast */}
            <div>
              <h3 className="text-lg font-semibold mb-4">5-Day Forecast</h3>
              <div className="space-y-3">
                {weather.forecast.map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-card border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {getWeatherIcon(day.condition, "sm")}
                      <div>
                        <p className="text-sm font-medium">{day.day}</p>
                        <p className="text-xs text-muted-foreground capitalize">{day.condition}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Umbrella className="h-3 w-3" />
                        <span>{day.chanceOfRain}%</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Droplets className="h-3 w-3" />
                        <span>{day.humidity}%</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${getTemperatureColor(day.high)}`}>{day.high}°</span>
                          <span className="text-xs text-muted-foreground">{day.low}°</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Cloud className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No weather data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
