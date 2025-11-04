"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Store, ShoppingBag, Shield, TrendingUp } from "lucide-react"
import { useTranslation } from "@/lib/accessibility-context"

export default function HomePage() {
  const t = useTranslation()

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-balance">{t("heroTitle")}</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">{t("heroDescription")}</p>
          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button size="lg">
                <ShoppingBag className="mr-2 h-5 w-5" />
                {t("browseProductsBtn")}
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg" variant="outline">
                <Store className="mr-2 h-5 w-5" />
                {t("startSelling")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">{t("whyChoose")}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">{t("securePayments")}</h3>
                <p className="text-muted-foreground">{t("securePaymentsDesc")}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <Store className="h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">{t("easyToSell")}</h3>
                <p className="text-muted-foreground">{t("easyToSellDesc")}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <TrendingUp className="h-12 w-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">{t("growBusiness")}</h3>
                <p className="text-muted-foreground">{t("growBusinessDesc")}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-primary text-primary-foreground rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">{t("readyToStart")}</h2>
          <p className="text-lg mb-8 opacity-90">{t("readyToStartDesc")}</p>
          <Link href="/auth/register">
            <Button size="lg" variant="secondary">
              {t("createAccount")}
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 {t("footerText")}</p>
        </div>
      </footer>
    </div>
  )
}
