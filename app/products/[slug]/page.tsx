import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { ProductDetails } from "@/components/product-details"
import { ReviewSection } from "@/components/review-section"

async function getProduct(slug: string) {
  const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products/${slug}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    return null
  }

  return res.json()
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <ProductDetails product={product} />

        <div className="mt-12">
          <ReviewSection productId={product.id} reviews={product.reviews} />
        </div>
      </div>
    </div>
  )
}
