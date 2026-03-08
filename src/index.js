import getLog from './git/getLog.js'
import parseLog from './git/parseLog.js'
import groupByDate from './git/groupByDate.js'
import { summarizeCommits } from './ai/summarize.js'
import saveMarkdownReport from './report/saveMarkdownReport.js'
import getSession from './ai/model.js'
import showWelcomeMessage from './ui/showWelcomeMessage.js'
import { runTask } from './ui/utils.js'
import savePDFReport from './report/savePDFReport.js'

// Showing welcome message
showWelcomeMessage()

// Getting logs from Git
const logOutput = await runTask('Retrieving commits', () => getLog())

// Parsing raw log string into an array
const parsedCommits = await runTask('Parsing log', () => parseLog(logOutput))

// Grouping commits by date (YYYY-MM-DD)
const commitsGroupedByDate = await runTask('Grouping by date', () =>
  groupByDate(parsedCommits),
)

// Loading the model and getting chat session
const session = await runTask('Loading LLM', () => getSession())

// Summarizing all commits grouped by date
const summariesByDate = await runTask(
  'Summarizing',
  () => summarizeCommits(session, commitsGroupedByDate),
  { color: 'magenta' },
)

// Saving report in Markdown and PDF files
await runTask('Generating report files', async () => {
  await saveMarkdownReport(summariesByDate)
  await savePDFReport(summariesByDate)
})
