import { LlamaChatSession } from 'node-llama-cpp'

async function summarize(session, commits) {
  const list = commits.map(c => `- ${c}`).join('\n')

  const prompt = `You are summarizing git commits into a work log.

Summarize the following commits into a short sentence
describing the work done that day.

Rules:
- no technical noise
- focus on purpose
- one short sentence
- professional tone
- no out of the path, only essential points

Commits:
${list}

Summary:
`

  const res = await session.prompt(prompt)
  return res.trim()
}

/**
 * Create a summary for each date in `commitsGroupedByDate`
 * @param {LlamaChatSession} session - LLM Llama Chat session
 * @param {import("../types/CommitsArray.js").CommitsArray} commitsGroupedByDate - Object with all commits grouped by date
 * @returns {Promise<Map<string, string>>} Summaries mapped by date
 */
export async function summarizeCommits(session, commitsGroupedByDate) {
  // Map each date with a summary
  const summariesByDate = new Map()

  for (const [date, commits] of Object.entries(commitsGroupedByDate)) {
    const summary = await summarize(session, commits)
    summariesByDate.set(date, summary)
  }

  return summariesByDate
}
