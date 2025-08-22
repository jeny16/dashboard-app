"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { useCrypto, type CryptoCurrency } from "@/hooks/useCrypto"
import {
  Search,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  ArrowUpDown,
  Star,
  Info,
} from "lucide-react"
import Image from "next/image"

interface CryptoWidgetProps {
  compact?: boolean
  showSearch?: boolean
  maxCryptos?: number
}

export function CryptoWidget({ compact = false, showSearch = true, maxCryptos = 10 }: CryptoWidgetProps) {
  const { cryptos, loading, error, searchCrypto, refreshCrypto, sortBy } = useCrypto()
  const [searchQuery, setSearchQuery] = useState("")
  const [sortField, setSortField] = useState<keyof CryptoCurrency>("market_cap_rank")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    searchCrypto(query)
  }

  const handleSort = (field: keyof CryptoCurrency) => {
    const newDirection = sortField === field && sortDirection === "asc" ? "desc" : "asc"
    setSortField(field)
    setSortDirection(newDirection)
    sortBy(field, newDirection)
  }

  const formatPrice = (price: number) => {
    if (price < 0.01) {
      return `$${price.toFixed(6)}`
    }
    if (price < 1) {
      return `$${price.toFixed(4)}`
    }
    if (price < 100) {
      return `$${price.toFixed(2)}`
    }
    return `$${price.toLocaleString()}`
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`
    }
    if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`
    }
    if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`
    }
    return `$${marketCap.toLocaleString()}`
  }

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) {
      return `$${(volume / 1e9).toFixed(2)}B`
    }
    if (volume >= 1e6) {
      return `$${(volume / 1e6).toFixed(2)}M`
    }
    return `$${volume.toLocaleString()}`
  }

  const getPriceChangeColor = (change: number) => {
    if (change > 0) return "text-green-600 dark:text-green-400"
    if (change < 0) return "text-red-600 dark:text-red-400"
    return "text-muted-foreground"
  }

  const getPriceChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-3 w-3" />
    if (change < 0) return <TrendingDown className="h-3 w-3" />
    return null
  }

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Crypto</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-3 w-16" />
            </div>
          ) : cryptos.length > 0 ? (
            <div>
              <div className="text-2xl font-bold">{formatPrice(cryptos[0].current_price)}</div>
              <p
                className={`text-xs flex items-center gap-1 ${getPriceChangeColor(cryptos[0].price_change_percentage_24h)}`}
              >
                {getPriceChangeIcon(cryptos[0].price_change_percentage_24h)}
                {cryptos[0].price_change_percentage_24h > 0 ? "+" : ""}
                {cryptos[0].price_change_percentage_24h.toFixed(1)}%
              </p>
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
              <TrendingUp className="h-5 w-5 text-primary" />
              Cryptocurrency Tracker
            </CardTitle>
            <CardDescription>Track your favorite cryptocurrencies in real-time</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={refreshCrypto} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {showSearch && (
          <div className="flex gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search cryptocurrencies..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select
              value={`${sortField}-${sortDirection}`}
              onValueChange={(value) => {
                const [field, direction] = value.split("-") as [keyof CryptoCurrency, "asc" | "desc"]
                handleSort(field)
              }}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="market_cap_rank-asc">Rank (Low to High)</SelectItem>
                <SelectItem value="market_cap_rank-desc">Rank (High to Low)</SelectItem>
                <SelectItem value="current_price-desc">Price (High to Low)</SelectItem>
                <SelectItem value="current_price-asc">Price (Low to High)</SelectItem>
                <SelectItem value="price_change_percentage_24h-desc">24h Change (High to Low)</SelectItem>
                <SelectItem value="price_change_percentage_24h-asc">24h Change (Low to High)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </CardHeader>

      <CardContent>
        {error && (
          <div className="text-center py-8">
            <p className="text-destructive mb-2">Failed to load cryptocurrency data</p>
            <Button variant="outline" onClick={refreshCrypto}>
              Try Again
            </Button>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {cryptos.slice(0, maxCryptos).length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No cryptocurrencies found</p>
              </div>
            ) : (
              cryptos
                .slice(0, maxCryptos)
                .map((crypto) => (
                  <CryptoCard
                    key={crypto.id}
                    crypto={crypto}
                    formatPrice={formatPrice}
                    formatMarketCap={formatMarketCap}
                    formatVolume={formatVolume}
                    getPriceChangeColor={getPriceChangeColor}
                    getPriceChangeIcon={getPriceChangeIcon}
                  />
                ))
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function CryptoCard({
  crypto,
  formatPrice,
  formatMarketCap,
  formatVolume,
  getPriceChangeColor,
  getPriceChangeIcon,
}: {
  crypto: CryptoCurrency
  formatPrice: (price: number) => string
  formatMarketCap: (marketCap: number) => string
  formatVolume: (volume: number) => string
  getPriceChangeColor: (change: number) => string
  getPriceChangeIcon: (change: number) => React.ReactNode
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-3 flex-1">
        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
          <Image
            src={crypto.image || "/placeholder.svg"}
            alt={crypto.name}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-sm truncate">{crypto.name}</h3>
            <Badge variant="secondary" className="text-xs">
              #{crypto.market_cap_rank}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground uppercase">{crypto.symbol}</p>
        </div>
      </div>

      <div className="text-right">
        <div className="font-semibold text-sm mb-1">{formatPrice(crypto.current_price)}</div>
        <div
          className={`text-xs flex items-center justify-end gap-1 ${getPriceChangeColor(crypto.price_change_percentage_24h)}`}
        >
          {getPriceChangeIcon(crypto.price_change_percentage_24h)}
          {crypto.price_change_percentage_24h > 0 ? "+" : ""}
          {crypto.price_change_percentage_24h.toFixed(2)}%
        </div>
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm">
            <Info className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-muted">
                <Image
                  src={crypto.image || "/placeholder.svg"}
                  alt={crypto.name}
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </div>
              {crypto.name} ({crypto.symbol.toUpperCase()})
            </DialogTitle>
            <DialogDescription>Detailed information about {crypto.name}</DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Price Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <DollarSign className="h-4 w-4 mx-auto mb-1 text-primary" />
                <p className="text-xs text-muted-foreground">Current Price</p>
                <p className="font-semibold">{formatPrice(crypto.current_price)}</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <BarChart3 className="h-4 w-4 mx-auto mb-1 text-blue-500" />
                <p className="text-xs text-muted-foreground">Market Cap</p>
                <p className="font-semibold">{formatMarketCap(crypto.market_cap)}</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <ArrowUpDown className="h-4 w-4 mx-auto mb-1 text-green-500" />
                <p className="text-xs text-muted-foreground">24h Volume</p>
                <p className="font-semibold">{formatVolume(crypto.total_volume)}</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <Star className="h-4 w-4 mx-auto mb-1 text-orange-500" />
                <p className="text-xs text-muted-foreground">Rank</p>
                <p className="font-semibold">#{crypto.market_cap_rank}</p>
              </div>
            </div>

            {/* 24h Stats */}
            <div>
              <h4 className="font-medium mb-3">24 Hour Statistics</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">24h High</p>
                  <p className="font-medium text-green-600">{formatPrice(crypto.high_24h)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">24h Low</p>
                  <p className="font-medium text-red-600">{formatPrice(crypto.low_24h)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">24h Change</p>
                  <p className={`font-medium ${getPriceChangeColor(crypto.price_change_24h)}`}>
                    {formatPrice(Math.abs(crypto.price_change_24h))}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">24h Change %</p>
                  <p
                    className={`font-medium flex items-center gap-1 ${getPriceChangeColor(crypto.price_change_percentage_24h)}`}
                  >
                    {getPriceChangeIcon(crypto.price_change_percentage_24h)}
                    {crypto.price_change_percentage_24h > 0 ? "+" : ""}
                    {crypto.price_change_percentage_24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Supply Information */}
            <div>
              <h4 className="font-medium mb-3">Supply Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Circulating Supply</p>
                  <p className="font-medium">{crypto.circulating_supply.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Supply</p>
                  <p className="font-medium">{crypto.total_supply?.toLocaleString() || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Max Supply</p>
                  <p className="font-medium">{crypto.max_supply?.toLocaleString() || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Market Cap Rank</p>
                  <p className="font-medium">#{crypto.market_cap_rank}</p>
                </div>
              </div>
            </div>

            {/* All Time High/Low */}
            <div>
              <h4 className="font-medium mb-3">All Time Records</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">All Time High</p>
                  <p className="font-medium text-green-600">{formatPrice(crypto.ath)}</p>
                  <p className="text-xs text-muted-foreground">{crypto.ath_change_percentage.toFixed(1)}% from ATH</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">All Time Low</p>
                  <p className="font-medium text-red-600">{formatPrice(crypto.atl)}</p>
                  <p className="text-xs text-muted-foreground">+{crypto.atl_change_percentage.toFixed(1)}% from ATL</p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
