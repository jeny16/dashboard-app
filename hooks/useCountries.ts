"use client"

import { useState, useEffect } from "react"
import axios from "axios"

export interface Country {
  name: {
    common: string
    official: string
  }
  cca2: string
  cca3: string
  capital?: string[]
  region: string
  subregion?: string
  population: number
  area: number
  languages?: { [key: string]: string }
  currencies?: {
    [key: string]: {
      name: string
      symbol: string
    }
  }
  flags: {
    png: string
    svg: string
  }
  coatOfArms?: {
    png?: string
    svg?: string
  }
  timezones: string[]
  continents: string[]
  borders?: string[]
  landlocked: boolean
  independent?: boolean
}

interface UseCountriesReturn {
  countries: Country[]
  selectedCountry: Country | null
  loading: boolean
  error: string | null
  searchCountries: (query: string) => void
  selectCountry: (country: Country) => void
  getCountryByCode: (code: string) => Country | undefined
  refreshCountries: () => void
  filterByRegion: (region: string) => void
}

const FALLBACK_COUNTRIES: Country[] = [
  {
    name: { common: "United States", official: "United States of America" },
    cca2: "US",
    cca3: "USA",
    capital: ["Washington, D.C."],
    region: "Americas",
    subregion: "North America",
    population: 331900000,
    area: 9833517,
    languages: { eng: "English" },
    currencies: { USD: { name: "United States dollar", symbol: "$" } },
    flags: { png: "/usa-flag.png", svg: "/usa-flag.png" },
    timezones: [
      "UTC-12:00",
      "UTC-11:00",
      "UTC-10:00",
      "UTC-09:00",
      "UTC-08:00",
      "UTC-07:00",
      "UTC-06:00",
      "UTC-05:00",
      "UTC-04:00",
    ],
    continents: ["North America"],
    borders: ["CAN", "MEX"],
    landlocked: false,
    independent: true,
  },
  {
    name: { common: "Germany", official: "Federal Republic of Germany" },
    cca2: "DE",
    cca3: "DEU",
    capital: ["Berlin"],
    region: "Europe",
    subregion: "Western Europe",
    population: 83240000,
    area: 357114,
    languages: { deu: "German" },
    currencies: { EUR: { name: "Euro", symbol: "€" } },
    flags: { png: "/germany-flag.png", svg: "/germany-flag.png" },
    timezones: ["UTC+01:00"],
    continents: ["Europe"],
    borders: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
    landlocked: false,
    independent: true,
  },
  {
    name: { common: "Japan", official: "Japan" },
    cca2: "JP",
    cca3: "JPN",
    capital: ["Tokyo"],
    region: "Asia",
    subregion: "Eastern Asia",
    population: 125800000,
    area: 377930,
    languages: { jpn: "Japanese" },
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } },
    flags: { png: "/japan-flag.png", svg: "/japan-flag.png" },
    timezones: ["UTC+09:00"],
    continents: ["Asia"],
    landlocked: false,
    independent: true,
  },
  {
    name: { common: "Brazil", official: "Federative Republic of Brazil" },
    cca2: "BR",
    cca3: "BRA",
    capital: ["Brasília"],
    region: "Americas",
    subregion: "South America",
    population: 215300000,
    area: 8515767,
    languages: { por: "Portuguese" },
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } },
    flags: { png: "/brazil-flag.png", svg: "/brazil-flag.png" },
    timezones: ["UTC-05:00", "UTC-04:00", "UTC-03:00", "UTC-02:00"],
    continents: ["South America"],
    borders: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
    landlocked: false,
    independent: true,
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia" },
    cca2: "AU",
    cca3: "AUS",
    capital: ["Canberra"],
    region: "Oceania",
    subregion: "Australia and New Zealand",
    population: 25690000,
    area: 7692024,
    languages: { eng: "English" },
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } },
    flags: { png: "/australia-flag.png", svg: "/australia-flag.png" },
    timezones: ["UTC+05:00", "UTC+06:30", "UTC+07:00", "UTC+08:00", "UTC+09:30", "UTC+10:00", "UTC+10:30", "UTC+11:00"],
    continents: ["Oceania"],
    landlocked: false,
    independent: true,
  },
]

export function useCountries(): UseCountriesReturn {
  const [countries, setCountries] = useState<Country[]>([])
  const [allCountries, setAllCountries] = useState<Country[]>([])
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCountries = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await axios.get(
        "https://restcountries.com/v3.1/all?fields=name,cca2,cca3,capital,region,subregion,population,area,languages,currencies,flags,coatOfArms,timezones,continents,borders,landlocked,independent",
      )

      if (response.status === 200) {
        const data: Country[] = response.data
        const sortedCountries = data.sort((a, b) => a.name.common.localeCompare(b.name.common))
        setAllCountries(sortedCountries)
        setCountries(sortedCountries.slice(0, 50)) // Show first 50 countries initially
        setSelectedCountry(sortedCountries[0])
      } else {
        throw new Error("Failed to fetch countries")
      }
    } catch (err) {
      console.warn("Countries API fetch failed, using fallback data:", err)
      setAllCountries(FALLBACK_COUNTRIES)
      setCountries(FALLBACK_COUNTRIES)
      setSelectedCountry(FALLBACK_COUNTRIES[0])
    } finally {
      setLoading(false)
    }
  }

  const searchCountries = (query: string) => {
    if (!query.trim()) {
      setCountries(allCountries.slice(0, 50))
      return
    }

    const filtered = allCountries.filter(
      (country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase()) ||
        country.name.official.toLowerCase().includes(query.toLowerCase()) ||
        country.capital?.some((cap) => cap.toLowerCase().includes(query.toLowerCase())) ||
        country.region.toLowerCase().includes(query.toLowerCase()),
    )
    setCountries(filtered.slice(0, 50))
  }

  const filterByRegion = (region: string) => {
    if (region === "all") {
      setCountries(allCountries.slice(0, 50))
      return
    }

    const filtered = allCountries.filter((country) => country.region.toLowerCase() === region.toLowerCase())
    setCountries(filtered)
  }

  const selectCountry = (country: Country) => {
    setSelectedCountry(country)
  }

  const getCountryByCode = (code: string): Country | undefined => {
    return allCountries.find((country) => country.cca2 === code || country.cca3 === code)
  }

  const refreshCountries = () => {
    fetchCountries()
  }

  useEffect(() => {
    fetchCountries()
  }, [])

  return {
    countries,
    selectedCountry,
    loading,
    error,
    searchCountries,
    selectCountry,
    getCountryByCode,
    refreshCountries,
    filterByRegion,
  }
}
