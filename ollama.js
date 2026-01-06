const mineflayer = require('mineflayer')
const fetch = require('node-fetch').default

// ====== 設定 ======
const BOT_NAME = "BOT"         
const OLLAMA_MODEL = "gemma:2b" 
const OLLAMA_URL = "http://localhost:11434/api/generate"

// ====== Mineflayer Bot ======
const bot = mineflayer.createBot({
  host: "localhost",
  port: 25565,
  username: BOT_NAME
})

bot.once("spawn", () => {
  console.log(`[INFO] Login ${BOT_NAME} `)
})

bot.on("chat", async (username, message) => {
  if (username === BOT_NAME) return

  const prefix = `@${BOT_NAME} chat `
  if (!message.startsWith(prefix)) return

  const userMessage = message.slice(prefix.length).trim()
  console.log(`[CHAT] ${username}: ${userMessage}`)

  try {
    const reply = await askOllama(userMessage)
    console.log(`[OLLAMA] ${reply}`)

    bot.chat(`@${username} ${reply}`)
  } catch (err) {
    bot.chat(`@${username} error`)
  }
})

async function askOllama(prompt) {
  const response = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt: prompt,
      stream: false
    })
  })

  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status}`)
  }

  const data = await response.json()
  return data.response
}
