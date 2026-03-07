import getLog from './git/getLog.js'
import parseLog from './git/parseLog.js'
import groupByDate from './git/groupByDate.js'
import session from './ai/model.js'
import summarize from './ai/summarize.js'
import { bold, magenta } from 'colorette'

// Getting logs from Git
const logOutput = getLog()

// Parsing raw log string into an array
const parsedCommits = parseLog(logOutput)

// Grouping commits by date (YYYY-MM-DD)
const commitsGroupedByDate = groupByDate(parsedCommits)

const commitsLists = Object.values(commitsGroupedByDate)

const response = await summarize(session, commitsLists[0])
console.log(bold(magenta('→ ')) + response)
