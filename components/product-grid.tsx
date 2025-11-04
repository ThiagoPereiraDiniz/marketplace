"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

interface Product {
  id: string
  title: string
  slug: string
  description: string
  priceCents: number
  images: string[]
  category: string | null
  averageRating: number
  reviewCount: number
  seller: {
    name: string | null
  }
}

export function ProductGrid() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true)
      const params = new URLSearchParams()

      if (searchParams?.get("search")) {
        params.set("search", searchParams.get("search")!)
      }
      if (searchParams?.get("category")) {
        params.set("category", searchParams.get("category")!)
      }

      const response = await fetch(`/api/products?${params}`)
      const data = await response.json()
      setProducts(data.products || [])
      setIsLoading(false)
    }

    fetchProducts()
  }, [searchParams])

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No products found</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <Link href={`/products/${product.slug}`}>
            <div className="aspect-video bg-muted relative overflow-hidden">
              {product.images[0] ? (
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.title}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">No image</div>
              )}
            </div>
          </Link>

          <CardContent className="pt-4">
            <Link href={`/products/${product.slug}`}>
              <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors line-clamp-1">
                {product.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>

            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="ml-1 text-sm font-medium">{product.averageRating.toFixed(1)}</span>
              </div>
              <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
            </div>

            <p className="text-sm text-muted-foreground">by {product.seller.name || "Unknown"}</p>
          </CardContent>

          <CardFooter className="flex items-center justify-between">
            <span className="text-2xl font-bold">${(product.priceCents / 100).toFixed(2)}</span>
            <Link href={`/products/${product.slug}`}>
              <Button>View Details</Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
