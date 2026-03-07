/**
 * Parse raw string of git log commits into an array
 * @param {string} log - Raw git log command output
 * @returns {Array.<{hash: string, date: string, message: string}>} Array of parsed commits
 */
function parseLog(log) {
  return log.split('\n').map(line => {
    const [hash, date, message] = line.split('|')

    return { hash, date, message }
  })
}

export default parseLog
