"use client"

import { Button } from "@/components/Button"
import * as React from "react"
import type { ThemeConfig } from "./ThemeSelector"

interface TerminalInputProps {
  onSubmit: (value: string) => void
  disabled?: boolean
  themeConfig: ThemeConfig
  fontSize?: number
}

const MAX_CHARS = 100

export function TerminalInput({ onSubmit, disabled, themeConfig, fontSize = 16 }: TerminalInputProps) {
  const [value, setValue] = React.useState("")
  const [rows, setRows] = React.useState(1)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    if (!disabled && textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [disabled])

  React.useEffect(() => {
    const lineHeight = fontSize * 1.4
    const newRows = Math.min(Math.ceil(textareaRef.current?.scrollHeight || 40 / lineHeight), 4)
    setRows(newRows)
  }, [value, fontSize])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim() && !disabled) {
      onSubmit(value)
      setValue("")
      setRows(1)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const charCount = value.length
  const isNearLimit = charCount >= MAX_CHARS * 0.9
  const isAtLimit = charCount >= MAX_CHARS

  return (
    <form 
      onSubmit={handleSubmit} 
      className="flex gap-2 p-4 border-t items-end"
      style={{ borderColor: themeConfig.border }}
    >
      <span 
        className="font-mono self-center shrink-0"
        style={{ color: themeConfig.text, fontSize: `${fontSize}px` }}
      >
        &gt;
      </span>
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, MAX_CHARS))}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="Type your action..."
          className="w-full bg-transparent border-none outline-none resize-none font-mono"
          style={{
            color: themeConfig.text,
            fontSize: `${fontSize}px`,
            lineHeight: 1.4,
          }}
          rows={rows}
        />
        <span 
          className="absolute bottom-1 right-0 font-mono text-xs"
          style={{ 
            color: isAtLimit ? themeConfig.accent : isNearLimit ? themeConfig.textMuted : themeConfig.textMuted,
          }}
        >
          {charCount}/{MAX_CHARS}
        </span>
      </div>
      <Button 
        type="submit" 
        size="sm" 
        disabled={disabled || !value.trim() || isAtLimit}
        style={{
          backgroundColor: themeConfig.border,
          color: themeConfig.background,
        }}
      >
        Send
      </Button>
    </form>
  )
}
