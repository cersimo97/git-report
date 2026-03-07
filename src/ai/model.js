import { fileURLToPath } from 'node:url'
import path from 'node:path'
import os from 'node:os'
import { getLlama, LlamaChatSession } from 'node-llama-cpp'
import { yellow } from 'colorette'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const llama = await getLlama()

console.log(yellow('Loading LLM...'))
const model = await llama.loadModel({
  modelPath: path.join(__dirname, '..', '..', 'models', 'phi3-mini.gguf'),
})
console.log(yellow('LLM loaded!'))

const context = await model.createContext({
  threads: os.cpus().length,
})

const session = new LlamaChatSession({
  contextSequence: context.getSequence(),
})

export default session
