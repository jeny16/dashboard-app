"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Moon, Sun, Menu, TrendingUp, Settings } from "lucide-react"
import { useTheme } from "next-themes"
import { NewsWidget } from "@/components/widgets/NewsWidget"
import { WeatherWidget } from "@/components/widgets/WeatherWidget"
import { CountryWidget } from "@/components/widgets/CountryWidget"
import { CryptoWidget } from "@/components/widgets/CryptoWidget"
import Link from "next/link"

export default function Dashboard() {
  const { theme, setTheme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 hidden md:flex">
            <a className="mr-6 flex items-center space-x-2" href="/">
              <span className="hidden ml-3 font-bold sm:inline-block">Next Gen Task</span>
            </a>
          </div>

          <Button
            variant="ghost"
            className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle Menu</span>
          </Button>

          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <Button
                variant="ghost"
                className="inline-flex items-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:text-accent-foreground h-9 px-4 py-2 relative w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64"
              >
                <span className="hidden lg:inline-flex">Search dashboard...</span>
                <span className="inline-flex lg:hidden">Search...</span>
              </Button>
            </div>
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <Settings className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">Settings</span>
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
          <p className="text-muted-foreground">Here's what's happening with your data today.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Link href="/news">
            <div className="cursor-pointer">
              <NewsWidget compact />
            </div>
          </Link>
          <Link href="/weather">
            <div className="cursor-pointer">
              <WeatherWidget compact />
            </div>
          </Link>
          <Link href="/countries">
            <div className="cursor-pointer">
              <CountryWidget compact />
            </div>
          </Link>
          <Link href="/crypto">
            <div className="cursor-pointer">
              <CryptoWidget compact />
            </div>
          </Link>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
            <TabsTrigger value="weather">Weather</TabsTrigger>
            <TabsTrigger value="countries">Countries</TabsTrigger>
            <TabsTrigger value="crypto">Crypto</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <div className="col-span-4">
                <NewsWidget maxArticles={4} />
              </div>

              <div className="col-span-3">
                <WeatherWidget showSearch={false} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <div className="col-span-3">
                <CountryWidget maxCountries={8} />
              </div>

              <div className="col-span-4">
                <CryptoWidget maxCryptos={6} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="news">
            <NewsWidget maxArticles={50} />
          </TabsContent>

          <TabsContent value="weather">
            <WeatherWidget />
          </TabsContent>

          <TabsContent value="countries">
            <CountryWidget maxCountries={50} />
          </TabsContent>

          <TabsContent value="crypto">
            <CryptoWidget maxCryptos={50} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
