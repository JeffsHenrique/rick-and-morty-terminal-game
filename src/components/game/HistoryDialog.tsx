"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Message } from "@/lib/ai"
import type { ThemeConfig } from "./ThemeSelector"
import { Button } from "@/components/Button"

interface HistoryDialogProps {
  history: Message[]
  themeConfig: ThemeConfig
  fontSize?: number
  trigger?: React.ReactNode
  onClear?: () => void
}

export function HistoryDialog({ history, themeConfig, fontSize = 14, trigger, onClear }: HistoryDialogProps) {
  const [open, setOpen] = React.useState(false)
  const [showConfirm, setShowConfirm] = React.useState(false)

  const displayFontSize = Math.max(12, fontSize - 4)

  const handleClear = () => {
    if (showConfirm) {
      onClear?.()
      setShowConfirm(false)
      setOpen(false)
    } else {
      setShowConfirm(true)
    }
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (!isOpen) {
      setShowConfirm(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <button
            className="font-mono text-xs transition-colors"
            style={{ color: themeConfig.textMuted }}
          >
            [+] History
          </button>
        )}
      </DialogTrigger>
      <DialogContent
        className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col"
        style={{
          backgroundColor: themeConfig.background,
          borderColor: themeConfig.border,
        }}
      >
        <DialogHeader>
          <DialogTitle
            className="font-mono"
            style={{ color: themeConfig.text }}
          >
            Game History
          </DialogTitle>
        </DialogHeader>
        
        <div 
          className="flex-1 overflow-y-auto space-y-4 p-4 font-mono"
          style={{ fontSize: `${displayFontSize}px` }}
        >
          {history.length === 0 ? (
            <p style={{ color: themeConfig.textMuted }}>No history yet...</p>
          ) : (
            history.map((message, index) => (
              <div
                key={index}
                className="whitespace-pre-wrap"
                style={{
                  color: message.role === "user" ? themeConfig.userText : themeConfig.text,
                }}
              >
                <span className="mr-2" style={{ color: themeConfig.textMuted }}>
                  {message.role === "user" ? ">" : "<"}
                </span>
                {message.content}
              </div>
            ))
          )}
        </div>

        {history.length > 0 && (
          <div className="flex justify-end gap-2 pt-4 border-t" style={{ borderColor: themeConfig.border }}>
            {showConfirm ? (
              <>
                <span 
                  className="font-mono text-xs self-center mr-2"
                  style={{ color: themeConfig.accent }}
                >
                  Confirm?
                </span>
                <Button
                  size="sm"
                  onClick={handleClear}
                  style={{
                    backgroundColor: themeConfig.accent,
                    color: themeConfig.background,
                  }}
                >
                  Yes
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowConfirm(false)}
                  style={{
                    borderColor: themeConfig.border,
                    color: themeConfig.text,
                  }}
                >
                  No
                </Button>
              </>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={handleClear}
                style={{
                  borderColor: themeConfig.border,
                  color: themeConfig.textMuted,
                }}
              >
                Clear History
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
