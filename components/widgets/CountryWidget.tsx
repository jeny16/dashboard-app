"use client"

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
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCountries } from "@/hooks/useCountries"
import {
  Search,
  RefreshCw,
  Globe,
  Users,
  MapPin,
  DollarSign,
  Languages,
  Clock,
  Mountain,
  Waves,
  Info,
} from "lucide-react"
import Image from "next/image"

interface CountryWidgetProps {
  compact?: boolean
  showSearch?: boolean
  maxCountries?: number
}

export function CountryWidget({ compact = false, showSearch = true, maxCountries = 10 }: CountryWidgetProps) {
  const {
    countries,
    selectedCountry,
    loading,
    error,
    searchCountries,
    selectCountry,
    refreshCountries,
    filterByRegion,
  } = useCountries()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    searchCountries(query)
  }

  const handleRegionFilter = (region: string) => {
    setSelectedRegion(region)
    filterByRegion(region)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + "B"
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M"
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K"
    }
    return num.toString()
  }

  const formatArea = (area: number) => {
    return area.toLocaleString() + " km²"
  }

  const getLanguagesList = (languages?: { [key: string]: string }) => {
    if (!languages) return "N/A"
    return Object.values(languages).join(", ")
  }

  const getCurrenciesList = (currencies?: { [key: string]: { name: string; symbol: string } }) => {
    if (!currencies) return "N/A"
    return Object.values(currencies)
      .map((curr) => `${curr.name} (${curr.symbol})`)
      .join(", ")
  }

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Countries</CardTitle>
          <Globe className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-3 w-20" />
            </div>
          ) : (
            <div>
              <div className="text-2xl font-bold">{countries.length}</div>
              <p className="text-xs text-muted-foreground">Available to explore</p>
            </div>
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
              <Globe className="h-5 w-5 text-primary" />
              Country Explorer
            </CardTitle>
            <CardDescription>Discover information about countries worldwide</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={refreshCountries} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {showSearch && (
          <div className="flex gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search countries..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedRegion} onValueChange={handleRegionFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Africa">Africa</SelectItem>
                <SelectItem value="Americas">Americas</SelectItem>
                <SelectItem value="Asia">Asia</SelectItem>
                <SelectItem value="Europe">Europe</SelectItem>
                <SelectItem value="Oceania">Oceania</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </CardHeader>

      <CardContent>
        {error && (
          <div className="text-center py-8">
            <p className="text-destructive mb-2">Failed to load countries</p>
            <Button variant="outline" onClick={refreshCountries}>
              Try Again
            </Button>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="w-16 h-12 rounded" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {/* Country List */}
            <div>
              <h3 className="text-sm font-medium mb-3">Countries ({countries.length})</h3>
              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {countries.slice(0, maxCountries).map((country) => (
                    <div
                      key={country.cca3}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors hover:bg-accent/50 ${
                        selectedCountry?.cca3 === country.cca3 ? "bg-accent border-primary" : "bg-card"
                      }`}
                      onClick={() => selectCountry(country)}
                    >
                      <div className="relative w-12 h-8 rounded overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={country.flags.png || "/placeholder.svg"}
                          alt={`${country.name.common} flag`}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{country.name.common}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {country.capital?.[0] || "No capital"} • {country.region}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Selected Country Details */}
            <div>
              {selectedCountry ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-12 rounded overflow-hidden bg-muted">
                      <Image
                        src={selectedCountry.flags.png || "/placeholder.svg"}
                        alt={`${selectedCountry.name.common} flag`}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{selectedCountry.name.common}</h3>
                      <p className="text-sm text-muted-foreground">{selectedCountry.name.official}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                      <MapPin className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Capital</p>
                        <p className="text-sm font-medium">{selectedCountry.capital?.[0] || "N/A"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                      <Users className="h-4 w-4 text-green-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Population</p>
                        <p className="text-sm font-medium">{formatNumber(selectedCountry.population)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                      <Mountain className="h-4 w-4 text-orange-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Area</p>
                        <p className="text-sm font-medium">{formatArea(selectedCountry.area)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                      <Globe className="h-4 w-4 text-purple-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Region</p>
                        <p className="text-sm font-medium">{selectedCountry.region}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Languages className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Languages</p>
                        <p className="text-sm">{getLanguagesList(selectedCountry.languages)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Currencies</p>
                        <p className="text-sm">{getCurrenciesList(selectedCountry.currencies)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {selectedCountry.landlocked ? (
                        <Mountain className="h-3 w-3 mr-1" />
                      ) : (
                        <Waves className="h-3 w-3 mr-1" />
                      )}
                      {selectedCountry.landlocked ? "Landlocked" : "Coastal"}
                    </Badge>
                    {selectedCountry.independent && <Badge variant="secondary">Independent</Badge>}
                    <Badge variant="outline">{selectedCountry.continents[0]}</Badge>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Info className="h-4 w-4 mr-2" />
                        More Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                          <div className="relative w-12 h-8 rounded overflow-hidden bg-muted">
                            <Image
                              src={selectedCountry.flags.png || "/placeholder.svg"}
                              alt={`${selectedCountry.name.common} flag`}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          {selectedCountry.name.common}
                        </DialogTitle>
                        <DialogDescription>
                          Detailed information about {selectedCountry.name.official}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium mb-2">Basic Information</h4>
                            <div className="space-y-2 text-sm">
                              <div>
                                <strong>Official Name:</strong> {selectedCountry.name.official}
                              </div>
                              <div>
                                <strong>Code:</strong> {selectedCountry.cca2} / {selectedCountry.cca3}
                              </div>
                              <div>
                                <strong>Region:</strong> {selectedCountry.region}
                              </div>
                              <div>
                                <strong>Subregion:</strong> {selectedCountry.subregion || "N/A"}
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">Geography</h4>
                            <div className="space-y-2 text-sm">
                              <div>
                                <strong>Area:</strong> {formatArea(selectedCountry.area)}
                              </div>
                              <div>
                                <strong>Population:</strong> {selectedCountry.population.toLocaleString()}
                              </div>
                              <div>
                                <strong>Landlocked:</strong> {selectedCountry.landlocked ? "Yes" : "No"}
                              </div>
                              <div>
                                <strong>Continents:</strong> {selectedCountry.continents.join(", ")}
                              </div>
                            </div>
                          </div>
                        </div>

                        {selectedCountry.timezones && (
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              Timezones
                            </h4>
                            <div className="flex flex-wrap gap-1">
                              {selectedCountry.timezones.map((tz, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tz}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {selectedCountry.borders && selectedCountry.borders.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2">Bordering Countries</h4>
                            <div className="flex flex-wrap gap-1">
                              {selectedCountry.borders.map((border, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {border}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Globe className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Select a country to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
