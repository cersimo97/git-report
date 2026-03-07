import getLog from './git/getLog.js'
import parseLog from './git/parseLog.js'
import groupByDate from './git/groupByDate.js'
import session from './ai/model.js'
import summarize from './ai/summarize.js'
import { bold, magenta } from 'colorette'

const logs = getLog()
const parsed = parseLog(logs)
const grouped = groupByDate(parsed)

const commitsGroups = Object.values(grouped)

const response = await summarize(session, commitsGroups[0])
console.log(bold(magenta('→ ')) + response)
