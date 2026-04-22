"use client"

import * as React from "react"
import type { FontSize } from "./FontSizeSelector"
import { HistoryDialog } from "./HistoryDialog"
import { TerminalInput } from "./TerminalInput"
import { TerminalOutput } from "./TerminalOutput"
import type { Theme, ThemeConfig } from "./ThemeSelector"
import { THEMES } from "./ThemeSelector"
import { playTypingSound, closeAudioContext, initAudio } from "@/lib/sound"

interface Message {
  role: "user" | "assistant" | "system"
  content: string
}

interface TerminalProps {
  messages: Message[]
  onSend: (value: string) => void
  isLoading?: boolean
  isGameOver?: boolean
  streamingContent?: string
  history?: Message[]
  theme?: Theme
  fontSize?: FontSize
  hasStarted?: boolean
  onClearHistory?: () => void
  soundEnabled?: boolean
}

export function Terminal({ 
  messages, 
  onSend, 
  isLoading, 
  isGameOver, 
  streamingContent, 
  history = [],
  theme = "matrix-green",
  fontSize = 32,
  hasStarted = false,
  onClearHistory,
  soundEnabled = true,
}: TerminalProps) {
  const themeConfig: ThemeConfig = THEMES[theme]
  const fontSizeStyle = { fontSize: `${fontSize}px` }
  const audioInitRef = React.useRef(false)

  const handleClick = () => {
    if (!audioInitRef.current) {
      initAudio()
      audioInitRef.current = true
    }
  }

  const handleTypingComplete = () => {
    closeAudioContext()
  }

  const handleCharTyped = () => {
    playTypingSound(soundEnabled)
  }

  return (
    <div 
      className="flex flex-col h-[60dvh] w-full max-w-5xl mx-auto rounded-lg border shadow-lg"
      onClick={handleClick}
      style={{
        backgroundColor: themeConfig.background,
        borderColor: themeConfig.border,
        boxShadow: `0 0 20px ${themeConfig.border}33`,
      }}
    >
      <div 
        className="flex items-center justify-between p-3 border-b"
        style={{ 
          borderColor: themeConfig.border,
          backgroundColor: `${themeConfig.background}ee`,
        }}
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span 
            className="ml-4 font-mono text-xs"
            style={{ color: themeConfig.textMuted }}
          >
            terminal — mystery_game
          </span>
        </div>
        
        {history.length > 0 && (
          <HistoryDialog
            history={history}
            themeConfig={themeConfig}
            fontSize={fontSize}
            onClear={onClearHistory}
          />
        )}
      </div>

      {!hasStarted ? (
        <div 
          className="flex-1 flex items-center justify-center"
          style={fontSizeStyle}
        >
          <p 
            className="font-mono text-center opacity-50"
            style={{ color: themeConfig.text }}
          >
            Click &quot;Start Game&quot; to begin...
          </p>
        </div>
      ) : (
        <>
          <TerminalOutput 
            messages={messages} 
            streamingContent={streamingContent} 
            themeConfig={themeConfig}
            fontSize={fontSize}
            onTypingComplete={handleTypingComplete}
            onCharTyped={handleCharTyped}
          />
          
          {isGameOver ? (
            <div 
              className="p-4 border-t"
              style={{ borderColor: themeConfig.border }}
            >
              <p 
                className="text-center font-mono animate-pulse"
                style={{ 
                  color: themeConfig.accent,
                  fontSize: `${fontSize * 0.75}px`,
                }}
              >
                — THE END —
              </p>
              <p 
                className="text-center font-mono mt-2"
                style={{ 
                  color: themeConfig.textMuted,
                  fontSize: `${fontSize * 0.5}px`,
                }}
              >
                Refresh to play again
              </p>
            </div>
          ) : (
            <TerminalInput 
              onSubmit={onSend} 
              disabled={isLoading} 
              themeConfig={themeConfig}
              fontSize={fontSize}
            />
          )}
        </>
      )}
    </div>
  )
}
