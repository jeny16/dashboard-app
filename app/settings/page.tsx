"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, TrendingUp, Key, Bell, Palette, Database, Save, Eye, EyeOff } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [showApiKeys, setShowApiKeys] = useState(false)
  const [apiKeys, setApiKeys] = useState({
    news: "",
    weather: "",
    unsplash: "",
  })
  // ...existing code...
  const [preferences, setPreferences] = useState({
    autoRefresh: true,
    refreshInterval: 30,
    defaultCurrency: "USD",
    temperatureUnit: "celsius",
  })

  const handleApiKeyChange = (key: string, value: string) => {
    setApiKeys((prev) => ({ ...prev, [key]: value }))
  }

  // ...existing code...

  const handlePreferenceChange = (key: string, value: any) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }

  const saveSettings = () => {
    // In a real app, this would save to localStorage or send to an API
  console.log("Saving settings:", { apiKeys, preferences })
    // Show success message
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Link href="/" className="mr-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <a className="mr-6 flex items-center space-x-2" href="/">
              <TrendingUp className="h-6 w-6 text-primary" />
              <span className="hidden font-bold sm:inline-block">Dashboard Hub</span>
            </a>
          </div>

          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <h1 className="text-lg font-semibold">Settings</h1>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              <svg
                className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
                fill="none"
                height="24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
              </svg>
              <svg
                className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
                fill="none"
                height="24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your dashboard preferences and API configurations</p>
        </div>

        <Tabs defaultValue="api-keys" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="api-keys">API Keys</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
          </TabsList>

          <TabsContent value="api-keys" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  API Key Management
                </CardTitle>
                <CardDescription>Configure your API keys to enable full functionality for each widget</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-keys">Show API Keys</Label>
                  <Button variant="outline" size="sm" onClick={() => setShowApiKeys(!showApiKeys)}>
                    {showApiKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="news-api">News API Key</Label>
                    <div className="flex gap-2">
                      <Input
                        id="news-api"
                        type={showApiKeys ? "text" : "password"}
                        placeholder="Enter your NewsAPI key"
                        value={apiKeys.news}
                        onChange={(e) => handleApiKeyChange("news", e.target.value)}
                      />
                      <Badge variant="secondary">Optional</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Get your free API key from{" "}
                      <a
                        href="https://newsapi.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        newsapi.org
                      </a>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weather-api">Weather API Key</Label>
                    <div className="flex gap-2">
                      <Input
                        id="weather-api"
                        type={showApiKeys ? "text" : "password"}
                        placeholder="Enter your OpenWeatherMap key"
                        value={apiKeys.weather}
                        onChange={(e) => handleApiKeyChange("weather", e.target.value)}
                      />
                      <Badge variant="secondary">Optional</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Get your free API key from{" "}
                      <a
                        href="https://openweathermap.org/api"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        openweathermap.org
                      </a>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unsplash-api">Unsplash API Key</Label>
                    <div className="flex gap-2">
                      <Input
                        id="unsplash-api"
                        type={showApiKeys ? "text" : "password"}
                        placeholder="Enter your Unsplash access key"
                        value={apiKeys.unsplash}
                        onChange={(e) => handleApiKeyChange("unsplash", e.target.value)}
                      />
                      <Badge variant="secondary">Optional</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Get your free API key from{" "}
                      <a
                        href="https://unsplash.com/developers"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        unsplash.com/developers
                      </a>
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={saveSettings} className="w-full">
                    <Save className="h-4 w-4 mr-2" />
                    Save API Keys
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications tab removed */}

          <TabsContent value="preferences" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Dashboard Preferences
                </CardTitle>
                <CardDescription>Customize how your dashboard behaves and displays data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="auto-refresh">Auto Refresh</Label>
                      <p className="text-sm text-muted-foreground">Automatically refresh widget data</p>
                    </div>
                    <Switch
                      id="auto-refresh"
                      checked={preferences.autoRefresh}
                      onCheckedChange={(checked) => handlePreferenceChange("autoRefresh", checked)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="refresh-interval">Refresh Interval (seconds)</Label>
                    <Input
                      id="refresh-interval"
                      type="number"
                      min="10"
                      max="300"
                      value={preferences.refreshInterval}
                      onChange={(e) => handlePreferenceChange("refreshInterval", Number.parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="default-currency">Default Currency</Label>
                    <select
                      id="default-currency"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={preferences.defaultCurrency}
                      onChange={(e) => handlePreferenceChange("defaultCurrency", e.target.value)}
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="JPY">JPY - Japanese Yen</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature-unit">Temperature Unit</Label>
                    <select
                      id="temperature-unit"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={preferences.temperatureUnit}
                      onChange={(e) => handlePreferenceChange("temperatureUnit", e.target.value)}
                    >
                      <option value="celsius">Celsius (°C)</option>
                      <option value="fahrenheit">Fahrenheit (°F)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={saveSettings} className="w-full">
                    <Save className="h-4 w-4 mr-2" />
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Appearance Settings
                </CardTitle>
                <CardDescription>Customize the look and feel of your dashboard</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Theme</Label>
                    <div className="flex gap-2">
                      <Button
                        variant={theme === "light" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("light")}
                      >
                        Light
                      </Button>
                      <Button
                        variant={theme === "dark" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("dark")}
                      >
                        Dark
                      </Button>
                      <Button
                        variant={theme === "system" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("system")}
                      >
                        System
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Color Scheme</Label>
                    <p className="text-sm text-muted-foreground">
                      The dashboard uses a cyan and blue color scheme optimized for readability and accessibility.
                    </p>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded bg-primary"></div>
                      <div className="w-8 h-8 rounded bg-secondary"></div>
                      <div className="w-8 h-8 rounded bg-accent"></div>
                      <div className="w-8 h-8 rounded bg-muted"></div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={saveSettings} className="w-full">
                    <Save className="h-4 w-4 mr-2" />
                    Save Appearance Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
