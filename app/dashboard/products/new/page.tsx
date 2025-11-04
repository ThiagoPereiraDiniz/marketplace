import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Navbar } from "@/components/navbar"
import { ProductForm } from "@/components/product-form"

export default async function NewProductPage() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "SELLER") {
    redirect("/")
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Create New Product</h1>
        <ProductForm sellerId={session.user.id} />
      </div>
    </div>
  )
}
