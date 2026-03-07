async function summarizeCommits(session, commits) {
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

export default summarizeCommits
