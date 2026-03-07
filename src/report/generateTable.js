/**
 * Create a Markdown table from a list of dates with summarized commits.
 * @param {Array.<[date: string, daySummary: string]>} summaryList - List of commits summary grouped by date
 * @returns {string} Markdown table filled with data
 */
export function generateTable(summaryList) {
  let md = '| Date | Activity |\n|---|---|\n'

  for (const [date, text] of summaryList) md += `| ${date} | ${text} |\n`

  return md
}
