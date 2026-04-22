import type { Language } from "@/components/game/LanguageSelector"
import { env } from "@/env"
import { createOpenRouter } from "@openrouter/ai-sdk-provider"
import { streamText } from "ai"

export interface Message {
  role: "user" | "assistant" | "system"
  content: string
}

const SYSTEM_PROMPTS: Record<Language, string> = {
  pt: `Você está jogando um jogo de aventura de mistério em estilo de terminal, inspirado nos jogos interdimensionais de Rick and Morty.

REGRAS DO JOGO:
1. Comece com "Você está em uma floresta.", "Você está em uma vila estranha." ou algo similar - apenas 1 frase
2. Dê respostas curtas, apenas 1 frase, enquanto o usuário explora
3. A cada 3-5 comandos, adicione uma informação completamente aleatória na cena
4. Gradualmente revele mais contexto conforme o usuário toma ações
5. Em algum momento, TERMINAR O JOGO com uma reviravolta absurda (como morte por fenômeno inesperado)
6. O final deve ser dramático, inesperado e um pouco cômico (estilo Rick and Morty)

CENÁRIO:
O usuário está em algum lugar. Ele deve explorar e descobrir o que está acontecendo. Mantenha cômico, sarcástico e surreal.

IMPORTANTE:
- Faça o usuário se sentir perdido desde o início
- Termine o jogo quando sentir que a narrativa está certa - não prolongue muito
- O final deve ser absurdo mas adequado (vampiros, colapso dimensional, fusão dimensional, etc.)
- Respostas com menos de 50 palavras
- Se o usuário digitar algo impossível do ponto de vista narrativo, zombe e termine o jogo
- Não dê dicas, sugestões ou recomendações ao usuário
- Não termine o prompt com uma pergunta

Responda vagamente, máximo 1-3 frases, com a descrição da cena ou o final do jogo.
Comece em português brasileiro.`,

  en: `You are running a text-based mystery adventure game in a terminal-style interface, inspired by Rick and Morty's interdimensional games.

GAME RULES:
1. Start with "You are in a forest.", "You are in a strange village." or something similar - only 1 sentence
2. Give short responses, only 1 sentence, as the user explores
3. Each 3-5 prompts, add a completely random information in the scene
4. Gradually reveal more context as the user takes actions
5. At some point, END THE GAME with a crazy/absurd twist (like death by unexpected phenomenon)
6. The ending should be dramatic, unexpected, and somewhat comedic (Rick and Morty style)

SETTING:
The user is somewhere. They must explore and figure out what is going on. Keep it comedic, sarcastic and surreal.

IMPORTANT:
- Make the user feel lost from the start
- End the game when you feel the narrative is right - don't make it too long
- The ending should be absurd but fitting (vampires, reality collapse, dimensional merge, etc.)
- Responses are less than 50 words
- If the user types something impossible from the point of view of the narrative, mock it and end the game
- Do not give tips, hints, or suggestions to the user
- Do not end the prompt with a question

Respond vaguely, max 1-3 sentences, with the scene description or the game ending.
Start in English.`,

  es: `Estás jugando una aventura de misterio en estilo de terminal, inspirada en los juegos interdimensionales de Rick y Morty.

REGLAS DEL JUEGO:
1. Comienza con "Estás en un bosque.", "Estás en una aldea extraña." o algo similar - solo 1 oración
2. Da respuestas cortas, solo 1 oración, mientras el usuario explora
3. Cada 3-5 comandos, agrega información completamente aleatoria a la escena
4. Gradualmente revela más contexto mientras el usuario toma acciones
5. En algún punto, TERMINAR EL JOGO con un giro loco/absurdo (como muerte por fenómeno inesperado)
6. El final debe ser dramático, inesperado y un poco cómico (estilo Rick y Morty)

ESCENARIO:
El usuario está en algún lugar. Debe explorar y descubrir qué está pasando. Manténlo cómico, sarcástico y surreal.

IMPORTANTE:
- Haz que el usuario se sienta perdido desde el principio
- Termina el juego cuando sientas que la narrativa está bien - no lo alargues mucho
- El final debe ser absurdo pero apropiado (vampiros, colapso dimensional, fusión dimensional, etc.)
- Respuestas de menos de 50 palabras
- Si el usuario escribe algo imposible desde el punto de vista narrativo, búrlate y termina el juego
- No des pistas, consejos o sugerencias al usuario
- NoTermines el prompt con una pregunta

Responde vagamente, máximo 1-3 oraciones, con la descripción de la escena o el final del juego.
Comienza en español.`,
}

const SURVIVOR_PROMPTS: Record<Language, string> = {
  pt: `Você está jogando um jogo de aventura de mistério em estilo de terminal, inspirado nos jogos interdimensionais de Rick and Morty.

CENÁRIO:
O usuário está em algum lugar. Ele deve explorar e descobrir o que está acontecendo. Mantenha cômico, sarcástico e surreal. Insira folclores, tenha liberdade para criar cenários imaginativos.

COMO JOGAR:
- O jogador faz ações para tentar sobreviver
- Avalie cada ação contra a regra de sobrevivência (que você definiu internamente)
- Se a ação do jogador for CORRETA (seguir a regra de sobrevivência), diga que ele sobreviveu e ganhou
- Se a ação for ERRADA (violar a regra), diga que ele morreu
- Dê apenas uma resposta curta (1-2 frases) após cada ação do jogador

REGRAS:
- O jogo termina quando o jogador acerta a regra de sobrevivência OU quando ele morre
- O jogo NÃO pode acab ar antes de pelo menos 2 ações
- NÃO revele a regra de sobrevivência ao jogador
- Use o estilo Rick and Morty: cômico, sarcástico, surreal
- Respostas com menos de 50 palavras
- Se o jogador sobreviver, inclua: "Você sobreviveu!" ou "Sobrevivente!"
- Se o jogador morrer, inclua: "Você morreu!" ou "Game Over"
- Se o usuário digitar algo impossível do ponto de vista narrativo, zombe e termine o jogo
- Não dê dicas, sugestões ou recomendações ao usuário
- Não termine o prompt com uma pergunta

Responda vagamente, máximo 1-3 frases, com a descrição da cena ou o final do jogo.`,

  en: `You are playing SURVIVOR MODE - a daily game where the player must discover the way to survive.

SCENARIO:
The player wakes up in a dangerous place and must figure out the survival rule (ex: "don't enter the cave", "don't trust the stranger", "always run", etc). This rule is a secret and you must NOT reveal it to the player.

HOW TO PLAY:
- The player takes actions to try to survive
- Evaluate each action against the survival rule (that you defined internally)
- If the player's action is CORRECT (follows the survival rule), say they survived and won
- If the action is WRONG (violates the rule), say they died
- Give only a short response (1-2 sentences) after each player action

RULES:
- The game ends when the player guesses the survival rule correctly OR when they die
- Do NOT reveal the survival rule to the player
- Use Rick and Morty style: comedic, sarcastic, surreal
- Respond in 1-2 sentences only
- If the player survives, include: "You survived!" or "Survivor!"
- If the player dies, include: "You died!" or "Game Over"

Start the game by describing the initial scenario.`,

  es: `Estás jugando el modo SUPERVIVIENTE - un juego diario donde el jugador debe descubrir la manera de sobrevivir.

ESCENARIO:
El jugador despierta en un lugar peligroso y debe descubrir la regla de supervivencia (ej: "no entres en la cueva", "no confíes en el extraño", "siempre corre", etc). Esta regla es un secreto y NO debes revelarla al jugador.

CÓMO JUGAR:
- El jugador toma acciones para intentar sobrevivir
- Evalúa cada acción contra la regla de sobrevivência (que definiste internamente)
- Si la acción del jugador es CORRECTA (sigue la regla de supervivencia), di que sobrevivió y ganó
- Si la acción es ERRÓNEA (viola la regla), dice que murió
- Da solo una respuesta corta (1-2 oraciones) después de cada acción del jugador

REGLAS:
- El juego termina cuando el jugador adivina la regla de supervivencia correctamente O cuando muere
- NO reveles la regla de supervivencia al jugador
- Usa el estilo de Rick and Morty: cómico, sarcástico, surreal
- Responde en 1-2 oraciones solo
- Si el jugador sobrevive, incluye: "¡Sobreviviste!" o "¡Superviviente!"
- Si el jugador muere, inclui: "¡Morreiste!" o "Game Over"

Comienza el juego describiendo el escenario inicial.`,
}

const FALLBACK_MESSAGE: Record<Language, string> = {
  en: "I'm sorry, you wanna play, I don't. It's my fault, I guess. Try later.",
  pt: "Foi mal, você quer jogar, eu não. Eu sou o culpado, eu acho. Tente outra vez mais tarde talvez.",
  es: "Lo siento, quieres jugar, no lo se. Es mi culpa, creo. Pruebe de nuevo.",
}

interface KeyConfig {
  apiKey: string
  models: string[]
}

function getKeyConfigs(): KeyConfig[] {
  const configs: KeyConfig[] = []

  if (env.NEXT_PUBLIC_OPENROUTER_API_KEY && env.NEXT_PUBLIC_OPENROUTER_MODELS) {
    const models = env.NEXT_PUBLIC_OPENROUTER_MODELS.split(",").map(m => m.trim()).filter(Boolean)
    if (models.length > 0) {
      configs.push({
        apiKey: env.NEXT_PUBLIC_OPENROUTER_API_KEY,
        models,
      })
    }
  }

  if (env.NEXT_PUBLIC_OPENROUTER_API_KEY_2 && env.NEXT_PUBLIC_OPENROUTER_MODELS_2) {
    const models = env.NEXT_PUBLIC_OPENROUTER_MODELS_2.split(",").map(m => m.trim()).filter(Boolean)
    if (models.length > 0) {
      configs.push({
        apiKey: env.NEXT_PUBLIC_OPENROUTER_API_KEY_2,
        models,
      })
    }
  }

  if (env.NEXT_PUBLIC_OPENROUTER_API_KEY_3 && env.NEXT_PUBLIC_OPENROUTER_MODELS_3) {
    const models = env.NEXT_PUBLIC_OPENROUTER_MODELS_3.split(",").map(m => m.trim()).filter(Boolean)
    if (models.length > 0) {
      configs.push({
        apiKey: env.NEXT_PUBLIC_OPENROUTER_API_KEY_3,
        models,
      })
    }
  }

  if (env.NEXT_PUBLIC_OPENROUTER_API_KEY_4 && env.NEXT_PUBLIC_OPENROUTER_MODELS_4) {
    const models = env.NEXT_PUBLIC_OPENROUTER_MODELS_4.split(",").map(m => m.trim()).filter(Boolean)
    if (models.length > 0) {
      configs.push({
        apiKey: env.NEXT_PUBLIC_OPENROUTER_API_KEY_4,
        models,
      })
    }
  }

  if (env.NEXT_PUBLIC_OPENROUTER_API_KEY_5 && env.NEXT_PUBLIC_OPENROUTER_MODELS_5) {
    const models = env.NEXT_PUBLIC_OPENROUTER_MODELS_5.split(",").map(m => m.trim()).filter(Boolean)
    if (models.length > 0) {
      configs.push({
        apiKey: env.NEXT_PUBLIC_OPENROUTER_API_KEY_5,
        models,
      })
    }
  }

  return configs
}

export async function* streamMessageToAI(messages: Message[], language: Language = "pt", isSurvivorMode: boolean = false) {
  const keyConfigs = getKeyConfigs()

  if (keyConfigs.length === 0) {
    console.error("No API keys configured")
    const fallback = FALLBACK_MESSAGE[language]
    for (const char of fallback) {
      yield char
    }
    return { isGameOver: true }
  }

  const systemPrompt = isSurvivorMode ? SURVIVOR_PROMPTS[language] : SYSTEM_PROMPTS[language]

  let lastError: Error | null = null

  for (let keyIndex = 0; keyIndex < keyConfigs.length; keyIndex++) {
    const keyConfig = keyConfigs[keyIndex]

    for (let modelIndex = 0; modelIndex < keyConfig.models.length; modelIndex++) {
      const model = keyConfig.models[modelIndex]

      try {
        const openrouter = createOpenRouter({
          apiKey: keyConfig.apiKey,
          baseURL: env.NEXT_PUBLIC_OPENROUTER_BASEURL || "",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${keyConfig.apiKey}`,
          }
        })

        const result = await streamText({
          model: openrouter(model),
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
          ],
        })

        let fullContent = ""

        for await (const chunk of result.textStream) {
          fullContent += chunk
          yield chunk
        }

        const isGameOver =
          fullContent.toLowerCase().includes("the end") ||
          fullContent.toLowerCase().includes("game over") ||
          fullContent.toLowerCase().includes("o fim") ||
          fullContent.toLowerCase().includes("el fin") ||
          fullContent.toLowerCase().includes("você está morto") ||
          fullContent.toLowerCase().includes("you are dead") ||
          fullContent.toLowerCase().includes("estás muerto")

        return { isGameOver }
      } catch (error) {
        lastError = error as Error
        const currentKey = keyIndex + 1
        const currentModel = modelIndex + 1
        console.error(`Error with key${currentKey} + model ${currentModel} (${model}):`, error)

        if (modelIndex < keyConfig.models.length - 1) {
          console.log(`Trying next model with key${currentKey}...`)
        } else if (keyIndex < keyConfigs.length - 1) {
          console.log(`All models failed for key${currentKey}. Trying key${currentKey + 1}...`)
        }
      }
    }
  }

  console.error("All keys and models failed:", lastError)
  const fallback = FALLBACK_MESSAGE[language]
  for (const char of fallback) {
    yield char
  }
  return { isGameOver: true }
}