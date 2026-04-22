"use client"

import { Button } from "@/components/Button"
import { CardContent, CardDescription, CardHeader, CardRoot, CardTitle } from "@/components/Card"
import { FontSizeSelector, LanguageSelector, Terminal, ThemeSelector, type FontSize, type Language, type Theme } from "@/components/game"
import { streamMessageToAI, type Message } from "@/lib/ai"
import Link from "next/link"
import * as React from "react"

const LANGUAGE_KEY = "survivor_language"
const THEME_KEY = "survivor_theme"
const FONT_SIZE_KEY = "survivor_fontSize"
const SURVIVOR_LAST_PLAYED = "survivor_last_played"
const SURVIVOR_STREAK = "survivor_streak"
const SURVIVOR_WINS = "survivor_wins"

const MAX_ATTEMPTS = 15

export default function Survivor() {
  const [messages, setMessages] = React.useState<Message[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [isGameOver, setIsGameOver] = React.useState(false)
  const [isWon, setIsWon] = React.useState(false)
  const [streamingContent, setStreamingContent] = React.useState<string>("")
  const [language, setLanguage] = React.useState<Language>("pt")
  const [theme, setTheme] = React.useState<Theme>("matrix-green")
  const [fontSize, setFontSize] = React.useState<FontSize>(32)
  const [hasStarted, setHasStarted] = React.useState(false)
  const [canPlay, setCanPlay] = React.useState(true)
  const [streak, setStreak] = React.useState(0)
  const [wins, setWins] = React.useState(0)
  const [alreadyPlayed, setAlreadyPlayed] = React.useState(false)

  const getTodayDate = () => new Date().toISOString().split("T")[0]

  React.useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY) as Language | null
    if (savedLanguage && ["en", "pt", "es"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }

    const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null
    if (savedTheme) {
      setTheme(savedTheme)
    }

    const savedFontSize = localStorage.getItem(FONT_SIZE_KEY) as FontSize | null
    if (savedFontSize && [12, 24, 32, 40, 48].includes(Number(savedFontSize))) {
      setFontSize(Number(savedFontSize) as FontSize)
    }

    const lastPlayed = localStorage.getItem(SURVIVOR_LAST_PLAYED)
    const today = getTodayDate()
    
    if (lastPlayed === today) {
      setAlreadyPlayed(true)
      setCanPlay(false)
    }

    const savedStreak = localStorage.getItem(SURVIVOR_STREAK)
    if (savedStreak) {
      setStreak(parseInt(savedStreak, 10))
    }

    const savedWins = localStorage.getItem(SURVIVOR_WINS)
    if (savedWins) {
      setWins(parseInt(savedWins, 10))
    }
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem(LANGUAGE_KEY, lang)
  }

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme)
    localStorage.setItem(THEME_KEY, newTheme)
  }

  const handleFontSizeChange = (size: FontSize) => {
    setFontSize(size)
    localStorage.setItem(FONT_SIZE_KEY, String(size))
  }

  const handleStartGame = () => {
    setHasStarted(true)
  }

  const handleSend = async (userInput: string) => {
    if (isGameOver || isLoading || !canPlay) return

    const userMessage: Message = { role: "user", content: userInput }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    setStreamingContent("")

    try {
      const allMessages = [...messages, userMessage]
      const generator = streamMessageToAI(allMessages, language, true)

      let streamedContent = ""
      for await (const chunk of generator) {
        streamedContent += chunk
        setStreamingContent(streamedContent)
      }

      const aiMessage: Message = { role: "assistant", content: streamedContent }
      setMessages((prev) => [...prev, aiMessage])
      setStreamingContent("")

      const won = 
        streamedContent.toLowerCase().includes("você sobreviveu") ||
        streamedContent.toLowerCase().includes("you survived") ||
        streamedContent.toLowerCase().includes("sobreviveu") ||
        streamedContent.toLowerCase().includes("sobrevivente") ||
        streamedContent.toLowerCase().includes("survivor") ||
        streamedContent.toLowerCase().includes("venceu") ||
        streamedContent.toLowerCase().includes("venceu") ||
        streamedContent.toLowerCase().includes("ganhou") ||
        streamedContent.toLowerCase().includes("you win")

      const lost = 
        streamedContent.toLowerCase().includes("você morreu") ||
        streamedContent.toLowerCase().includes("you died") ||
        streamedContent.toLowerCase().includes("morreu") ||
        streamedContent.toLowerCase().includes("game over") ||
        streamedContent.toLowerCase().includes("the end")

      if (won || lost || messages.length >= MAX_ATTEMPTS * 2) {
        setIsGameOver(true)
        setIsWon(won)
        
        const today = getTodayDate()
        localStorage.setItem(SURVIVOR_LAST_PLAYED, today)
        setAlreadyPlayed(true)
        setCanPlay(false)

        if (won) {
          const newStreak = streak + 1
          const newWins = wins + 1
          setStreak(newStreak)
          setWins(newWins)
          localStorage.setItem(SURVIVOR_STREAK, String(newStreak))
          localStorage.setItem(SURVIVOR_WINS, String(newWins))
        } else {
          setStreak(0)
          localStorage.setItem(SURVIVOR_STREAK, "0")
        }
      }
    } catch (error) {
      console.error(error)
      const errorMessage: Message = {
        role: "assistant",
        content: "Error: Failed to get response from the mystery realm...",
      }
      setMessages((prev) => [...prev, errorMessage])
      setStreamingContent("")
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    if (hasStarted && messages.length === 0 && !isLoading && canPlay) {
      handleSend("start")
    }
  }, [hasStarted])

  return (
    <main className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <CardRoot className="mb-4 bg-transparent border-none shadow-none">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-mono text-red-500 tracking-wider">
              SURVIVOR MODE
            </CardTitle>
            <CardDescription className="text-muted-foreground font-mono text-xs">
              Daily Challenge - Find the Way to Survive
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="flex flex-wrap justify-center gap-6 font-mono text-sm">
              <div className="flex flex-col items-center">
                <span className="text-muted-foreground">Streak</span>
                <span className="text-orange-500 text-lg font-bold">{streak}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-muted-foreground">Wins</span>
                <span className="text-green-500 text-lg font-bold">{wins}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-muted-foreground">Status</span>
                <span className={canPlay ? "text-green-500" : "text-red-500"}>
                  {canPlay ? "Available" : "Played"}
                </span>
              </div>
            </div>
            
            {!alreadyPlayed && (
              <>
                <p className="text-xs text-muted-foreground font-mono">
                  Discover the way to survive. You have 15 attempts (hidden).
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <LanguageSelector 
                    value={language} 
                    onChange={handleLanguageChange}
                  />
                  <ThemeSelector
                    value={theme}
                    onChange={handleThemeChange}
                  />
                  <FontSizeSelector
                    value={fontSize}
                    onChange={handleFontSizeChange}
                  />
                </div>
              </>
            )}

            {alreadyPlayed && !hasStarted && (
              <div className="py-8">
                <p className="text-xl font-mono text-red-400 mb-4">
                  You have already played today!
                </p>
                <p className="text-sm font-mono text-muted-foreground mb-4">
                  Come back tomorrow for a new challenge.
                </p>
              </div>
            )}

            {!hasStarted && !alreadyPlayed && (
              <div className="pt-4">
                <Button
                  onClick={handleStartGame}
                  className="font-mono text-lg px-8 py-6"
                  style={{
                    backgroundColor: "#ff0000",
                    color: "#ffffff",
                  }}
                >
                  START CHALLENGE
                </Button>
              </div>
            )}

            <div className="pt-4">
              <Link href="/">
                <Button
                  variant="outline"
                  className="font-mono"
                  style={{
                    borderColor: "#ff0000",
                    color: "#ff0000",
                  }}
                >
                  Back to Terminal Mystery
                </Button>
              </Link>
            </div>
          </CardContent>
        </CardRoot>

        {hasStarted && (
          <Terminal
            messages={messages}
            onSend={handleSend}
            isLoading={isLoading}
            isGameOver={isGameOver}
            streamingContent={streamingContent}
            history={[]}
            theme={theme}
            fontSize={fontSize}
            hasStarted={hasStarted}
          />
        )}

        {isGameOver && (
          <div className="mt-8 text-center">
            <p className={`font-mono text-2xl ${isWon ? "text-green-500" : "text-red-500"}`}>
              {isWon ? "YOU SURVIVED!" : "YOU DIED"}
            </p>
            <p className="font-mono text-sm text-muted-foreground mt-2">
              {isWon ? `Streak: ${streak} | Total Wins: ${wins}` : `Come back tomorrow!`}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
