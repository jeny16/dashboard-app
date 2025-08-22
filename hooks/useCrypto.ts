"use client"

import { useState, useEffect } from "react"
import axios from "axios"

export interface CryptoCurrency {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation?: number
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply?: number
  max_supply?: number
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  last_updated: string
  sparkline_in_7d?: {
    price: number[]
  }
}

interface UseCryptoReturn {
  cryptos: CryptoCurrency[]
  loading: boolean
  error: string | null
  searchCrypto: (query: string) => void
  refreshCrypto: () => void
  sortBy: (field: keyof CryptoCurrency, direction: "asc" | "desc") => void
}

const FALLBACK_CRYPTOS: CryptoCurrency[] = [
  {
    id: "bitcoin",
    symbol: "btc",
    name: "Bitcoin",
    image: "/placeholder.svg?key=btc",
    current_price: 42350,
    market_cap: 830000000000,
    market_cap_rank: 1,
    total_volume: 25000000000,
    high_24h: 43200,
    low_24h: 41800,
    price_change_24h: 1250,
    price_change_percentage_24h: 5.2,
    market_cap_change_24h: 24000000000,
    market_cap_change_percentage_24h: 2.98,
    circulating_supply: 19600000,
    total_supply: 19600000,
    max_supply: 21000000,
    ath: 69000,
    ath_change_percentage: -38.6,
    ath_date: "2021-11-10T14:24:11.849Z",
    atl: 67.81,
    atl_change_percentage: 62341.8,
    atl_date: "2013-07-06T00:00:00.000Z",
    last_updated: new Date().toISOString(),
  },
  {
    id: "ethereum",
    symbol: "eth",
    name: "Ethereum",
    image: "/placeholder.svg?key=eth",
    current_price: 2650,
    market_cap: 318000000000,
    market_cap_rank: 2,
    total_volume: 15000000000,
    high_24h: 2720,
    low_24h: 2580,
    price_change_24h: 82,
    price_change_percentage_24h: 3.1,
    market_cap_change_24h: 9800000000,
    market_cap_change_percentage_24h: 3.18,
    circulating_supply: 120000000,
    total_supply: 120000000,
    ath: 4878,
    ath_change_percentage: -45.7,
    ath_date: "2021-11-10T14:24:19.604Z",
    atl: 0.432979,
    atl_change_percentage: 612089.1,
    atl_date: "2015-10-20T00:00:00.000Z",
    last_updated: new Date().toISOString(),
  },
  {
    id: "cardano",
    symbol: "ada",
    name: "Cardano",
    image: "/placeholder.svg?key=ada",
    current_price: 0.45,
    market_cap: 15800000000,
    market_cap_rank: 8,
    total_volume: 580000000,
    high_24h: 0.47,
    low_24h: 0.44,
    price_change_24h: -0.008,
    price_change_percentage_24h: -1.8,
    market_cap_change_24h: -290000000,
    market_cap_change_percentage_24h: -1.8,
    circulating_supply: 35000000000,
    total_supply: 45000000000,
    max_supply: 45000000000,
    ath: 3.09,
    ath_change_percentage: -85.4,
    ath_date: "2021-09-02T06:00:10.474Z",
    atl: 0.01925275,
    atl_change_percentage: 2238.2,
    atl_date: "2020-03-13T02:22:55.391Z",
    last_updated: new Date().toISOString(),
  },
  {
    id: "solana",
    symbol: "sol",
    name: "Solana",
    image: "/placeholder.svg?key=sol",
    current_price: 98.5,
    market_cap: 45000000000,
    market_cap_rank: 5,
    total_volume: 2800000000,
    high_24h: 102.3,
    low_24h: 95.8,
    price_change_24h: 4.2,
    price_change_percentage_24h: 4.5,
    market_cap_change_24h: 1900000000,
    market_cap_change_percentage_24h: 4.4,
    circulating_supply: 456000000,
    total_supply: 580000000,
    ath: 259.96,
    ath_change_percentage: -62.1,
    ath_date: "2021-11-06T21:54:35.825Z",
    atl: 0.500801,
    atl_change_percentage: 19563.8,
    atl_date: "2020-05-11T19:35:23.449Z",
    last_updated: new Date().toISOString(),
  },
  {
    id: "chainlink",
    symbol: "link",
    name: "Chainlink",
    image: "/placeholder.svg?key=link",
    current_price: 14.25,
    market_cap: 8400000000,
    market_cap_rank: 12,
    total_volume: 420000000,
    high_24h: 14.8,
    low_24h: 13.9,
    price_change_24h: 0.35,
    price_change_percentage_24h: 2.5,
    market_cap_change_24h: 205000000,
    market_cap_change_percentage_24h: 2.5,
    circulating_supply: 590000000,
    total_supply: 1000000000,
    max_supply: 1000000000,
    ath: 52.7,
    ath_change_percentage: -73.0,
    ath_date: "2021-05-10T00:13:57.214Z",
    atl: 0.148183,
    atl_change_percentage: 9518.4,
    atl_date: "2017-11-29T00:00:00.000Z",
    last_updated: new Date().toISOString(),
  },
]

export function useCrypto(): UseCryptoReturn {
  const [cryptos, setCryptos] = useState<CryptoCurrency[]>([])
  const [allCryptos, setAllCryptos] = useState<CryptoCurrency[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCrypto = async () => {
    setLoading(true)
    setError(null)

    try {
      // Try CoinGecko API (free tier available)
      const response = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h",
      )

      if (response.status === 200) {
        const data: CryptoCurrency[] = response.data
        setAllCryptos(data)
        setCryptos(data.slice(0, 20)) // Show top 20 initially
      } else {
        throw new Error("CoinGecko API request failed")
      }
    } catch (err) {
      console.warn("Crypto API fetch failed, using fallback data:", err)
      setAllCryptos(FALLBACK_CRYPTOS)
      setCryptos(FALLBACK_CRYPTOS)
    } finally {
      setLoading(false)
    }
  }

  const searchCrypto = (query: string) => {
    if (!query.trim()) {
      setCryptos(allCryptos.slice(0, 20))
      return
    }

    const filtered = allCryptos.filter(
      (crypto) =>
        crypto.name.toLowerCase().includes(query.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(query.toLowerCase()),
    )
    setCryptos(filtered)
  }

  const sortBy = (field: keyof CryptoCurrency, direction: "asc" | "desc") => {
    const sorted = [...cryptos].sort((a, b) => {
      const aVal = a[field]
      const bVal = b[field]

      if (typeof aVal === "number" && typeof bVal === "number") {
        return direction === "asc" ? aVal - bVal : bVal - aVal
      }

      if (typeof aVal === "string" && typeof bVal === "string") {
        return direction === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }

      return 0
    })
    setCryptos(sorted)
  }

  const refreshCrypto = () => {
    fetchCrypto()
  }

  useEffect(() => {
    fetchCrypto()

    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchCrypto, 30000)
    return () => clearInterval(interval)
  }, [])

  return {
    cryptos,
    loading,
    error,
    searchCrypto,
    refreshCrypto,
    sortBy,
  }
}
