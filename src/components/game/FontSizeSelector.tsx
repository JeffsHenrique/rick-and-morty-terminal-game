"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type FontSize = 12 | 24 | 32 | 40 | 48

const FONT_SIZES: FontSize[] = [12, 24, 32, 40, 48]

interface FontSizeSelectorProps {
  value: FontSize
  onChange: (size: FontSize) => void
  disabled?: boolean
}

export function FontSizeSelector({ value, onChange, disabled }: FontSizeSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-mono text-muted-foreground">Font:</span>
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as FontSize)}
        disabled={disabled}
        className={cn(
          "bg-transparent border border-green-900/50 rounded px-2 py-1",
          "font-mono text-xs cursor-pointer",
          "focus:outline-none focus:ring-1 focus:ring-green-500",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        {FONT_SIZES.map((size) => (
          <option key={size} value={size} className="bg-zinc-900 text-green-400">
            {size}px
          </option>
        ))}
      </select>
    </div>
  )
}
