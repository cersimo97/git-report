import { fileURLToPath } from 'node:url'
import path from 'node:path'
import os from 'node:os'
import { getLlama, LlamaChatSession, LlamaLogLevel } from 'node-llama-cpp'

/**
 * Loads the LLM and returns a Llama ChatSession object
 * @param {string} modelName - Name of the LLM to load
 * @returns {Promise.<LlamaChatSession>} ChatSession object
 */
async function getSession(modelName = 'phi3-mini.gguf') {
  const __dirname = path.dirname(fileURLToPath(import.meta.url))

  const llama = await getLlama({ logLevel: LlamaLogLevel.disabled })

  const model = await llama.loadModel({
    modelPath: path.join(__dirname, '..', '..', 'models', modelName),
  })

  const context = await model.createContext({
    threads: os.cpus().length,
  })

  const session = new LlamaChatSession({
    contextSequence: context.getSequence(),
  })

  return session
}

export default getSession
