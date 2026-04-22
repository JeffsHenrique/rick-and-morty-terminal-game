"use client"

import * as React from "react"
import type { ThemeConfig } from "./ThemeSelector"

interface Message {
  role: "user" | "assistant" | "system"
  content: string
}

interface TerminalOutputProps {
  messages: Message[]
  streamingContent?: string
  themeConfig: ThemeConfig
  fontSize?: number
  onTypingComplete?: () => void
  onCharTyped?: () => void
}

export function TerminalOutput({ messages, streamingContent, themeConfig, fontSize = 16, onTypingComplete, onCharTyped }: TerminalOutputProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [displayedContent, setDisplayedContent] = React.useState("")
  const typingTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)
  const prevContentLengthRef = React.useRef<number>(0)

  React.useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [messages, displayedContent])

  React.useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
      typingTimeoutRef.current = null
    }

    if (streamingContent === "" || streamingContent === undefined) {
      setDisplayedContent("")
      prevContentLengthRef.current = 0
      return
    }

    if (streamingContent) {
      if (displayedContent === "" || prevContentLengthRef.current === 0) {
        prevContentLengthRef.current = streamingContent.length
        typeContent(streamingContent)
      } else if (streamingContent.length > displayedContent.length) {
        const newChars = streamingContent.slice(displayedContent.length)
        typeNewChars(newChars)
      }
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [streamingContent])

  const typeContent = (content: string) => {
    let index = 0
    const chars = content.split("")

    const typeNextChar = () => {
      if (index < chars.length) {
        setDisplayedContent(chars.slice(0, index + 1).join(""))
        if (onCharTyped) onCharTyped()
        index++
        typingTimeoutRef.current = setTimeout(typeNextChar, 25)
      } else if (onTypingComplete && content.length > 0) {
        onTypingComplete()
      }
    }

    setDisplayedContent("")
    typeNextChar()
  }

  const typeNewChars = (newChars: string) => {
    let index = 0
    const chars = newChars.split("")

    const typeNextChar = () => {
      if (index < chars.length) {
        setDisplayedContent(prev => prev + chars[index])
        if (onCharTyped) onCharTyped()
        index++
        typingTimeoutRef.current = setTimeout(typeNextChar, 25)
      } else if (onTypingComplete && (streamingContent?.length || 0) > 0) {
        onTypingComplete()
      }
    }

    typeNextChar()
  }

  React.useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [])

  const fontSizeStyle = { fontSize: `${fontSize}px` }
  const cursorHeight = Math.max(16, fontSize * 0.8)

  return (
    <div 
      ref={containerRef} 
      className="flex-1 overflow-y-auto space-y-4 p-4 font-mono"
      style={fontSizeStyle}
    >
      {messages.map((message, index) => (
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
      ))}

      {streamingContent !== undefined && streamingContent !== "" && (
        <div className="whitespace-pre-wrap" style={{ color: themeConfig.text }}>
          <span className="mr-2" style={{ color: themeConfig.textMuted }}>&lt;</span>
          {displayedContent}
          <span 
            className="inline-block animate-pulse ml-0.5" 
            style={{ 
              width: "2px", 
              height: `${cursorHeight}px`, 
              backgroundColor: themeConfig.text 
            }} 
          />
        </div>
      )}
    </div>
  )
}