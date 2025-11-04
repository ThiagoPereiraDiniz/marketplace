import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Navbar } from "@/components/navbar"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardProducts } from "@/components/dashboard-products"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus } from "lucide-react"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "SELLER") {
    redirect("/")
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Seller Dashboard</h1>
            <p className="text-muted-foreground">Manage your products and track your sales</p>
          </div>

          <Link href="/dashboard/products/new">
            <Button size="lg">
              <Plus className="mr-2 h-5 w-5" />
              Add Product
            </Button>
          </Link>
        </div>

        <DashboardStats sellerId={session.user.id} />

        <div className="mt-8">
          <DashboardProducts sellerId={session.user.id} />
        </div>
      </div>
    </div>
  )
}
