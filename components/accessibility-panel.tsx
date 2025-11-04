"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Settings, Languages, Type, Contrast, Volume2, VolumeX, X } from "lucide-react"
import { useAccessibility, useTranslation } from "@/lib/accessibility-context"

const languageFlags = {
  pt: { flag: "🇧🇷", name: "Português" },
  en: { flag: "🇺🇸", name: "English" },
  es: { flag: "🇪🇸", name: "Español" },
}

export function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const {
    language,
    setLanguage,
    fontSize,
    setFontSize,
    contrastMode,
    setContrastMode,
    isReading,
    startReading,
    stopReading,
  } = useAccessibility()
  const t = useTranslation()

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full h-14 w-14 shadow-lg"
          aria-label={t("accessibility")}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Settings className="h-6 w-6" />}
        </Button>
      </div>

      {/* Accessibility Panel */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 w-80 shadow-2xl">
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Settings className="h-5 w-5" />
                {t("accessibility")}
              </h3>
            </div>

            {/* Language Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Languages className="h-4 w-4" />
                {t("language")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(languageFlags) as Array<keyof typeof languageFlags>).map((lang) => (
                  <Button
                    key={lang}
                    variant={language === lang ? "default" : "outline"}
                    size="sm"
                    onClick={() => setLanguage(lang)}
                    className="flex flex-col items-center gap-1 h-auto py-2"
                  >
                    <span className="text-2xl">{languageFlags[lang].flag}</span>
                    <span className="text-xs">{languageFlags[lang].name}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Type className="h-4 w-4" />
                {t("fontSize")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={fontSize === "normal" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFontSize("normal")}
                >
                  {t("normal")}
                </Button>
                <Button
                  variant={fontSize === "large" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFontSize("large")}
                >
                  {t("large")}
                </Button>
                <Button
                  variant={fontSize === "extra-large" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFontSize("extra-large")}
                >
                  {t("extraLarge")}
                </Button>
              </div>
            </div>

            {/* Contrast Mode */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Contrast className="h-4 w-4" />
                {t("contrast")}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={contrastMode === "normal" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setContrastMode("normal")}
                >
                  {t("normal")}
                </Button>
                <Button
                  variant={contrastMode === "high" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setContrastMode("high")}
                >
                  {t("highContrast")}
                </Button>
              </div>
            </div>

            {/* Text to Speech */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                {isReading ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                {t("textToSpeech")}
              </label>
              <Button
                variant={isReading ? "destructive" : "default"}
                size="sm"
                onClick={isReading ? stopReading : startReading}
                className="w-full"
              >
                {isReading ? t("stopReading") : t("startReading")}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
