export function generateTable(summary) {
  let md = '| Date | Activity |\n|---|---|\n'

  for (const [date, text] of Object.entries(summary))
    md += `| ${date} | ${text} |\n`

  return md
}
