import getLog from './git/getLog.js'
import parseLog from './git/parseLog.js'
import groupByDate from './git/groupByDate.js'
import summarize from './ai/summarize.js'
import saveMarkdownReport from './report/saveMarkdownReport.js'
import getSession from './ai/model.js'
import ora from 'ora'
import { green } from 'colorette'
import showWelcomeMessage from './ui/showWelcomeMessage.js'

// Showing welcome message
showWelcomeMessage()

// Getting logs from Git
const spinner = ora('Retrieving commits...').start()
const logOutput = getLog()
spinner.succeed(`Retrieving commits... ${green('Done')}`)

// Parsing raw log string into an array
spinner.start('Parsing log...')
const parsedCommits = parseLog(logOutput)
spinner.succeed(`Parsing log... ${green('Done')}`)

// Grouping commits by date (YYYY-MM-DD)
spinner.start('Grouping by date...')
const commitsGroupedByDate = groupByDate(parsedCommits)
spinner.succeed(`Grouping by date... ${green('Done')}`)

// Map each date with a summary
const summariesByDate = new Map()

// Loading the model and getting chat session
spinner.start('Loading LLM...')
const session = await getSession()
spinner.succeed(`Loading LLM... ${green('Done')}`)

spinner.color = 'magenta'
spinner.start('Summarizing...')
for (const [date, commits] of Object.entries(commitsGroupedByDate)) {
  const summary = await summarize(session, commits)
  summariesByDate.set(date, summary)
}
spinner.succeed(`Summarizing... ${green('Done')}`)

spinner.color = 'cyan'
spinner.start('Generating report file...')
await saveMarkdownReport(summariesByDate)
spinner.succeed(`Generating report file... ${green('Done')}`)
