"use client"

import { useState, useEffect } from "react"
import axios from "axios"

export interface NewsArticle {
  id: string
  title: string
  description: string
  url: string
  urlToImage: string
  publishedAt: string
  source: {
    name: string
  }
  category?: string
}

interface UseNewsReturn {
  articles: NewsArticle[]
  loading: boolean
  error: string | null
  searchNews: (query: string) => void
  filterByCategory: (category: string) => void
  refreshNews: () => void
}

const FALLBACK_NEWS: NewsArticle[] = [
  {
    id: "1",
    title: "Revolutionary AI Technology Transforms Healthcare Industry",
    description:
      "New artificial intelligence breakthrough promises to revolutionize patient care and medical diagnostics worldwide.",
    url: "#",
    urlToImage: "/healthcare-technology-integration.png",
    publishedAt: new Date().toISOString(),
    source: { name: "Tech Today" },
    category: "technology",
  },
  {
    id: "2",
    title: "Global Climate Summit Reaches Historic Agreement",
    description: "World leaders unite on ambitious climate action plan with unprecedented international cooperation.",
    url: "#",
    urlToImage: "/climate-summit-global.png",
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    source: { name: "World News" },
    category: "environment",
  },
  {
    id: "3",
    title: "Stock Markets Hit Record Highs Amid Economic Recovery",
    description: "Major indices surge as investors show confidence in post-pandemic economic growth and stability.",
    url: "#",
    urlToImage: "/placeholder-kk8me.png",
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    source: { name: "Financial Times" },
    category: "business",
  },
  {
    id: "4",
    title: "Space Exploration Mission Discovers New Exoplanet",
    description: "Scientists announce the discovery of a potentially habitable exoplanet in a nearby star system.",
    url: "#",
    urlToImage: "/space-exploration-planet.png",
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    source: { name: "Science Daily" },
    category: "science",
  },
  {
    id: "5",
    title: "Olympic Games Preparation Enters Final Phase",
    description:
      "Athletes from around the world prepare for the upcoming Olympic Games with record-breaking performances.",
    url: "#",
    urlToImage: "/olympic-sports-training.png",
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    source: { name: "Sports Network" },
    category: "sports",
  },
]

export function useNews(): UseNewsReturn {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [allArticles, setAllArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNews = async (query?: string) => {
    setLoading(true)
    setError(null)

    try {
      // Try JSONPlaceholder first (no API key required)
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=10")

      if (response.status === 200) {
        const posts = response.data
        const transformedArticles: NewsArticle[] = posts.map((post: any, index: number) => ({
          id: post.id.toString(),
          title: post.title.charAt(0).toUpperCase() + post.title.slice(1),
          description: post.body.substring(0, 150) + "...",
          url: "#",
          urlToImage: `/placeholder.svg?height=200&width=300&query=news article ${index + 1}`,
          publishedAt: new Date(Date.now() - index * 3600000).toISOString(),
          source: { name: "News API" },
          category: ["technology", "business", "science", "sports", "entertainment"][index % 5],
        }))

        setAllArticles(transformedArticles)
        setArticles(transformedArticles)
      } else {
        throw new Error("API request failed")
      }
    } catch (err) {
      console.warn("API fetch failed, using fallback data:", err)
      setAllArticles(FALLBACK_NEWS)
      setArticles(FALLBACK_NEWS)
    } finally {
      setLoading(false)
    }
  }

  const searchNews = (query: string) => {
    if (!query.trim()) {
      setArticles(allArticles)
      return
    }

    const filtered = allArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.description.toLowerCase().includes(query.toLowerCase()),
    )
    setArticles(filtered)
  }

  const filterByCategory = (category: string) => {
    if (category === "all") {
      setArticles(allArticles)
      return
    }

    const filtered = allArticles.filter((article) => article.category?.toLowerCase() === category.toLowerCase())
    setArticles(filtered)
  }

  const refreshNews = () => {
    fetchNews()
  }

  useEffect(() => {
    fetchNews()
  }, [])

  return {
    articles,
    loading,
    error,
    searchNews,
    filterByCategory,
    refreshNews,
  }
}
