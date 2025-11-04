"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User, Store, LogOut, Package } from "lucide-react"
import { useTranslation } from "@/lib/accessibility-context"

export function Navbar() {
  const { data: session } = useSession()
  const t = useTranslation()

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            MarketHub
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/products">
              <Button variant="ghost">{t("browseProducts")}</Button>
            </Link>

            {session ? (
              <>
                {session.user.role === "SELLER" && (
                  <Link href="/dashboard">
                    <Button variant="ghost">
                      <Store className="mr-2 h-4 w-4" />
                      {t("dashboard")}
                    </Button>
                  </Link>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href="/orders">
                        <Package className="mr-2 h-4 w-4" />
                        {t("myOrders")}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => signOut()}>
                      <LogOut className="mr-2 h-4 w-4" />
                      {t("signOut")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="ghost">{t("signIn")}</Button>
                </Link>
                <Link href="/auth/register">
                  <Button>{t("getStarted")}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
