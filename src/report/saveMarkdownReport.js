import fs from 'node:fs/promises'
import { generateTable } from './generateTable.js'

/**
 * Save a Markdown file containing summirized
 * commits report grouped by date.
 * @param {Map.<string, string>} summariesByDate
 * @returns {Promise.<void>}
 */
async function saveMarkdownReport(summariesByDate, fileName = 'summary.md') {
  let fileContent = '# Report Git commits\n\n'
  const summaryList = [...summariesByDate.entries()]
  const table = generateTable(summaryList)
  fileContent = fileContent.concat(table)

  await fs.writeFile(fileName, fileContent)
}

export default saveMarkdownReport
