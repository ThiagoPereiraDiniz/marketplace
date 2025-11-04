"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ProductDetailsProps {
  product: {
    id: string
    title: string
    description: string
    priceCents: number
    images: string[]
    category: string | null
    inventory: number | null
    averageRating: number
    reviewCount: number
    seller: {
      id: string
      name: string | null
      email: string
    }
  }
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const { data: session } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [selectedImage, setSelectedImage] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const handleBuyNow = async () => {
    if (!session) {
      router.push("/auth/signin")
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              id: product.id,
              title: product.title,
              priceCents: product.priceCents,
              qty: 1,
            },
          ],
        }),
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error("Failed to create checkout session")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start checkout",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Images */}
      <div className="space-y-4">
        <div className="aspect-square bg-muted rounded-lg overflow-hidden">
          {product.images[selectedImage] ? (
            <img
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">No image available</div>
          )}
        </div>

        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="space-y-6">
        {product.category && <Badge variant="secondary">{product.category}</Badge>}

        <div>
          <h1 className="text-4xl font-bold mb-2">{product.title}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 font-medium">{product.averageRating.toFixed(1)}</span>
            </div>
            <span className="text-muted-foreground">{product.reviewCount} reviews</span>
          </div>

          <p className="text-muted-foreground mb-4">by {product.seller.name || "Unknown Seller"}</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold">${(product.priceCents / 100).toFixed(2)}</span>
            </div>

            {product.inventory !== null && (
              <p className="text-sm text-muted-foreground mb-4">{product.inventory} in stock</p>
            )}

            <Button
              size="lg"
              className="w-full"
              onClick={handleBuyNow}
              disabled={isLoading || (product.inventory !== null && product.inventory === 0)}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {isLoading ? "Processing..." : "Buy Now"}
            </Button>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Description</h2>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{product.description}</p>
        </div>
      </div>
    </div>
  )
}
