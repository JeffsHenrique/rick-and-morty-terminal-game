"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type Theme = 
  | "matrix-green" 
  | "cyber-cyan" 
  | "warm-amber" 
  | "minimal-light"
  | "retro-rose"
  | "ocean-blue"
  | "neon-purple"
  | "solar-red"
  | "forest-teal"
  | "classic-mono"
  | "ghostly-white"

export interface ThemeConfig {
  name: string
  background: string
  text: string
  textMuted: string
  border: string
  accent: string
  userText: string
}

export const THEMES: Record<Theme, ThemeConfig> = {
  "matrix-green": {
    name: "Matrix Green",
    background: "#000000",
    text: "#00ff00",
    textMuted: "#008800",
    border: "#00ff00",
    accent: "#00ff00",
    userText: "#00ff00",
  },
  "cyber-cyan": {
    name: "Cyber Cyan",
    background: "#000000",
    text: "#00ffff",
    textMuted: "#008888",
    border: "#00ffff",
    accent: "#00ffff",
    userText: "#00ffff",
  },
  "warm-amber": {
    name: "Warm Amber",
    background: "#1a1410",
    text: "#ffb000",
    textMuted: "#996600",
    border: "#ffb000",
    accent: "#ffb000",
    userText: "#ffb000",
  },
  "minimal-light": {
    name: "Minimal Light",
    background: "#ffffff",
    text: "#1a1a1a",
    textMuted: "#666666",
    border: "#cccccc",
    accent: "#1a1a1a",
    userText: "#1a1a1a",
  },
  "retro-rose": {
    name: "Retro Rose",
    background: "#0a0008",
    text: "#ff6b9d",
    textMuted: "#994466",
    border: "#ff6b9d",
    accent: "#ff6b9d",
    userText: "#ff6b9d",
  },
  "ocean-blue": {
    name: "Ocean Blue",
    background: "#000814",
    text: "#4da8da",
    textMuted: "#1e5a7a",
    border: "#4da8da",
    accent: "#4da8da",
    userText: "#4da8da",
  },
  "neon-purple": {
    name: "Neon Purple",
    background: "#1a001a",
    text: "#bf00ff",
    textMuted: "#6600aa",
    border: "#bf00ff",
    accent: "#bf00ff",
    userText: "#bf00ff",
  },
  "solar-red": {
    name: "Solar Red",
    background: "#1a0505",
    text: "#ff4400",
    textMuted: "#992200",
    border: "#ff4400",
    accent: "#ff4400",
    userText: "#ff4400",
  },
  "forest-teal": {
    name: "Forest Teal",
    background: "#001a1a",
    text: "#00ff99",
    textMuted: "#009955",
    border: "#00ff99",
    accent: "#00ff99",
    userText: "#00ff99",
  },
  "classic-mono": {
    name: "Classic Mono",
    background: "#000000",
    text: "#cccccc",
    textMuted: "#666666",
    border: "#cccccc",
    accent: "#cccccc",
    userText: "#cccccc",
  },
  "ghostly-white": {
    name: "Ghostly White",
    background: "#0d0d0d",
    text: "#e0e0e0",
    textMuted: "#808080",
    border: "#e0e0e0",
    accent: "#e0e0e0",
    userText: "#e0e0e0",
  },
}

interface ThemeSelectorProps {
  value: Theme
  onChange: (theme: Theme) => void
  disabled?: boolean
}

export function ThemeSelector({ value, onChange, disabled }: ThemeSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-mono text-muted-foreground">Theme:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Theme)}
        disabled={disabled}
        className={cn(
          "bg-transparent border rounded px-2 py-1",
          "font-mono text-xs cursor-pointer",
          "focus:outline-none focus:ring-1",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
        style={{
          borderColor: THEMES[value]?.border || "#666",
          color: THEMES[value]?.text || "#fff",
        }}
      >
        {Object.entries(THEMES).map(([key, theme]) => (
          <option 
            key={key} 
            value={key}
            style={{ 
              backgroundColor: theme.background, 
              color: theme.text 
            }}
          >
            {theme.name}
          </option>
        ))}
      </select>
    </div>
  )
}
