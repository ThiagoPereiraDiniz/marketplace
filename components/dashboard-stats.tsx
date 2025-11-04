import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, ShoppingCart, Star } from "lucide-react"

interface DashboardStatsProps {
  sellerId: string
}

export async function DashboardStats({ sellerId }: DashboardStatsProps) {
  const [products, orders, reviews] = await Promise.all([
    prisma.product.count({
      where: { sellerId },
    }),
    prisma.order.findMany({
      where: {
        status: "PAID",
        items: {
          path: "$[*].sellerId",
          array_contains: sellerId,
        },
      },
    }),
    prisma.review.findMany({
      where: {
        product: {
          sellerId,
        },
      },
    }),
  ])

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalCents, 0)
  const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0

  const stats = [
    {
      title: "Total Revenue",
      value: `$${(totalRevenue / 100).toFixed(2)}`,
      icon: DollarSign,
      description: "From all sales",
    },
    {
      title: "Products",
      value: products.toString(),
      icon: Package,
      description: "Active listings",
    },
    {
      title: "Orders",
      value: orders.length.toString(),
      icon: ShoppingCart,
      description: "Completed orders",
    },
    {
      title: "Average Rating",
      value: avgRating.toFixed(1),
      icon: Star,
      description: `From ${reviews.length} reviews`,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
