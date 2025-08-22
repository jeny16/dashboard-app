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
import { useNews, type NewsArticle } from "@/hooks/useNews"
import { Search, RefreshCw, ExternalLink, Calendar, Newspaper } from "lucide-react"
import Image from "next/image"

interface NewsWidgetProps {
  compact?: boolean
  showSearch?: boolean
  maxArticles?: number
}

export function NewsWidget({ compact = false, showSearch = true, maxArticles = 6 }: NewsWidgetProps) {
  const { articles, loading, error, searchNews, filterByCategory, refreshNews } = useNews()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    searchNews(query)
  }

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category)
    filterByCategory(category)
  }

  const displayedArticles = articles.slice(0, maxArticles)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return date.toLocaleDateString()
  }

  const getCategoryColor = (category?: string) => {
    const colors = {
      technology: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
      business: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      science: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
      sports: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
      entertainment: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
      environment: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
  }

  if (compact) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Latest News</CardTitle>
          <Newspaper className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <div>
              <div className="text-2xl font-bold">{articles.length}</div>
              <p className="text-xs text-muted-foreground">articles available</p>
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
              <Newspaper className="h-5 w-5 text-primary" />
              Latest News
            </CardTitle>
            <CardDescription>Stay updated with the latest headlines from around the world</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={refreshNews} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {showSearch && (
          <div className="flex gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedCategory} onValueChange={handleCategoryFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="entertainment">Entertainment</SelectItem>
                <SelectItem value="environment">Environment</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </CardHeader>

      <CardContent>
        {error && (
          <div className="text-center py-8">
            <p className="text-destructive mb-2">Failed to load news</p>
            <Button variant="outline" onClick={refreshNews}>
              Try Again
            </Button>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="w-20 h-20 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {displayedArticles.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Newspaper className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No articles found</p>
              </div>
            ) : (
              displayedArticles.map((article) => (
                <NewsArticleCard
                  key={article.id}
                  article={article}
                  getCategoryColor={getCategoryColor}
                  formatDate={formatDate}
                />
              ))
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function NewsArticleCard({
  article,
  getCategoryColor,
  formatDate,
}: {
  article: NewsArticle
  getCategoryColor: (category?: string) => string
  formatDate: (dateString: string) => string
}) {
  return (
    <div className="flex gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
        <Image
          src={article.urlToImage || "/placeholder.svg"}
          alt={article.title}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-sm leading-tight line-clamp-2">{article.title}</h3>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="flex-shrink-0">
                <ExternalLink className="h-3 w-3" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-left">{article.title}</DialogTitle>
                <DialogDescription className="text-left">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <span>{article.source.name}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(article.publishedAt)}
                    </span>
                  </div>
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={article.urlToImage || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 600px"
                  />
                </div>
                <p className="text-sm leading-relaxed">{article.description}</p>
                <div className="flex items-center justify-between pt-4 border-t">
                  {article.category && (
                    <Badge variant="secondary" className={getCategoryColor(article.category)}>
                      {article.category}
                    </Badge>
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      Read Full Article
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{article.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{article.source.name}</span>
            <span>•</span>
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          {article.category && (
            <Badge variant="secondary" className={`text-xs ${getCategoryColor(article.category)}`}>
              {article.category}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}
