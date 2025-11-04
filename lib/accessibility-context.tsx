"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Language } from "./i18n"

type FontSize = "normal" | "large" | "extra-large"
type ContrastMode = "normal" | "high"

interface AccessibilityContextType {
  language: Language
  setLanguage: (lang: Language) => void
  fontSize: FontSize
  setFontSize: (size: FontSize) => void
  contrastMode: ContrastMode
  setContrastMode: (mode: ContrastMode) => void
  isReading: boolean
  startReading: () => void
  stopReading: () => void
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt")
  const [fontSize, setFontSize] = useState<FontSize>("normal")
  const [contrastMode, setContrastMode] = useState<ContrastMode>("normal")
  const [isReading, setIsReading] = useState(false)

  // Load preferences from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    const savedFontSize = localStorage.getItem("fontSize") as FontSize
    const savedContrast = localStorage.getItem("contrastMode") as ContrastMode

    if (savedLang) setLanguage(savedLang)
    if (savedFontSize) setFontSize(savedFontSize)
    if (savedContrast) setContrastMode(savedContrast)
  }, [])

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem("language", language)
    localStorage.setItem("fontSize", fontSize)
    localStorage.setItem("contrastMode", contrastMode)

    // Apply font size to document
    document.documentElement.classList.remove("font-normal", "font-large", "font-extra-large")
    document.documentElement.classList.add(`font-${fontSize}`)

    // Apply contrast mode
    document.documentElement.classList.remove("contrast-normal", "contrast-high")
    document.documentElement.classList.add(`contrast-${contrastMode}`)
  }, [language, fontSize, contrastMode])

  const startReading = () => {
    if ("speechSynthesis" in window) {
      const text = document.body.innerText
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language === "pt" ? "pt-BR" : language === "es" ? "es-ES" : "en-US"
      utterance.onend = () => setIsReading(false)
      window.speechSynthesis.speak(utterance)
      setIsReading(true)
    }
  }

  const stopReading = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      setIsReading(false)
    }
  }

  return (
    <AccessibilityContext.Provider
      value={{
        language,
        setLanguage,
        fontSize,
        setFontSize,
        contrastMode,
        setContrastMode,
        isReading,
        startReading,
        stopReading,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider")
  }
  return context
}

export function useTranslation() {
  const { language } = useAccessibility()
  const { translations } = require("./i18n")

  return (key: string) => {
    return translations[language][key] || key
  }
}
