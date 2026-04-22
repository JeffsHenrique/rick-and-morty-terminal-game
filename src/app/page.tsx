"use client"

import { Button } from "@/components/Button"
import { CardContent, CardDescription, CardHeader, CardRoot, CardTitle } from "@/components/Card"
import { FontSizeSelector, LanguageSelector, Terminal, ThemeSelector, type FontSize, type Language, type Theme } from "@/components/game"
import { streamMessageToAI, type Message } from "@/lib/ai"
import * as React from "react"

const HISTORY_KEY = "terminal_mystery_history"
const LANGUAGE_KEY = "terminal_mystery_language"
const THEME_KEY = "terminal_mystery_theme"
const FONT_SIZE_KEY = "terminal_mystery_fontSize"

export default function Home() {
  const [messages, setMessages] = React.useState<Message[]>([])
  const [history, setHistory] = React.useState<Message[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [isGameOver, setIsGameOver] = React.useState(false)
  const [streamingContent, setStreamingContent] = React.useState<string>("")
  const [language, setLanguage] = React.useState<Language>("pt")
  const [theme, setTheme] = React.useState<Theme>("matrix-green")
  const [fontSize, setFontSize] = React.useState<FontSize>(32)
  const [hasStarted, setHasStarted] = React.useState(false)

  React.useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY) as Language | null
    if (savedLanguage && ["en", "pt", "es"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }

    const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null
    if (savedTheme && ["matrix-green", "cyber-cyan", "warm-amber", "minimal-light", "retro-rose", "ocean-blue", "neon-purple", "solar-red", "forest-teal", "classic-mono", "ghostly-white"].includes(savedTheme)) {
      setTheme(savedTheme)
    }

    const savedFontSize = localStorage.getItem(FONT_SIZE_KEY) as FontSize | null
    if (savedFontSize && [12, 24, 32, 40, 48].includes(Number(savedFontSize))) {
      setFontSize(Number(savedFontSize) as FontSize)
    }

    const savedHistory = localStorage.getItem(HISTORY_KEY)
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch {
        console.error("Failed to parse history from localStorage")
      }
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

  const handleClearHistory = () => {
    setHistory([])
    setMessages([])
    localStorage.removeItem(HISTORY_KEY)
  }

  const handleStartGame = () => {
    setHasStarted(true)
  }

  const handleSend = async (userInput: string) => {
    if (isGameOver || isLoading) return

    const userMessage: Message = { role: "user", content: userInput }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    setStreamingContent("")

    try {
      const allMessages = [...messages, userMessage]
      const generator = streamMessageToAI(allMessages, language)

      let streamedContent = ""
      for await (const chunk of generator) {
        streamedContent += chunk
        setStreamingContent(streamedContent)
      }

      const aiMessage: Message = { role: "assistant", content: streamedContent }

      const newMessages = [...messages, userMessage, aiMessage]
      const newHistory = [...history, ...newMessages]
      
      setHistory(newHistory)
      localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory))
      
      setMessages([aiMessage])
      setStreamingContent("")

      const gameEnded =
        streamedContent.toLowerCase().includes("the end") ||
        streamedContent.toLowerCase().includes("game over") ||
        streamedContent.toLowerCase().includes("o fim") ||
        streamedContent.toLowerCase().includes("FIM") ||
        streamedContent.toLowerCase().includes("fim") ||
        streamedContent.toLowerCase().includes("o jogo acabou") ||
        streamedContent.toLowerCase().includes("jogo acabou") ||
        streamedContent.toLowerCase().includes("acabou") ||
        streamedContent.toLowerCase().includes("fim do jogo") ||
        streamedContent.toLowerCase().includes("el final") ||
        streamedContent.toLowerCase().includes("el fin") ||
        streamedContent.toLowerCase().includes("você está morto") ||
        streamedContent.toLowerCase().includes("you are dead") ||
        streamedContent.toLowerCase().includes("estás muerto")
      setIsGameOver(gameEnded)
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
    if (hasStarted && messages.length === 0 && !isLoading && !isGameOver) {
      handleSend("start")
    }
  }, [hasStarted])

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <CardRoot className="mb-8 bg-transparent border-none shadow-none">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-mono text-green-500 tracking-wider">
              TERMINAL MYSTERY
            </CardTitle>
            <CardDescription className="text-muted-foreground font-mono text-xs">
              Rick and Morty Interdimensional Game Console
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-xs text-muted-foreground font-mono">
              Explore. Survive. Try not to die.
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
            {!hasStarted && (
              <div className="pt-4 flex justify-center items-center gap-4">
                <Button
                  onClick={handleStartGame}
                  className="font-mono text-lg px-8 py-6"
                  style={{
                    backgroundColor: "#00ff00",
                    color: "#000000",
                  }}
                >
                  START GAME
                </Button>
                {/* <Link href="/survivor">
                  <Button
                    variant="outline"
                    className="font-mono"
                    style={{
                      borderColor: "#ff0000",
                      color: "#ffffff",
                    }}
                  >
                    Switch to Survivor Mode
                  </Button>
                </Link> */}
              </div>
            )}
          </CardContent>
        </CardRoot>

        <Terminal
          messages={messages}
          onSend={handleSend}
          isLoading={isLoading}
          isGameOver={isGameOver}
          streamingContent={streamingContent}
          history={history}
          theme={theme}
          fontSize={fontSize}
          hasStarted={hasStarted}
          onClearHistory={handleClearHistory}
        />
      </div>
    </main>
  )
}
