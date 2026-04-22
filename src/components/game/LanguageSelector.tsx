"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type Language = "en" | "pt" | "es"

interface LanguageSelectorProps {
  value: Language
  onChange: (lang: Language) => void
  disabled?: boolean
}

const labels: Record<Language, string> = {
  en: "English",
  pt: "Português",
  es: "Español",
}

export function LanguageSelector({ value, onChange, disabled }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-mono text-muted-foreground">Language:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Language)}
        disabled={disabled}
        className={cn(
          "bg-transparent border border-green-900/50 rounded px-2 py-1",
          "font-mono text-xs text-green-400 cursor-pointer",
          "focus:outline-none focus:ring-1 focus:ring-green-500",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        {Object.entries(labels).map(([key, label]) => (
          <option key={key} value={key} className="bg-zinc-900 text-green-400">
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}
