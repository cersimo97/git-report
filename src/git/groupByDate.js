/**
 * @typedef {Array.<{hash: string, date: string, message: string}>} CommitsArray
 * @param {string} hash - Commit hash
 * @param {string} date - Commit author date
 * @param {string} message - Commit message
 */

/**
 * Groups commits by date (with YYYY-MM-DD format).
 * Returns an object where keys are dates in YYYY-MM-DD format,
 * and each value is an array of objects.
 *
 * @param {CommitsArray} commits - Array of previously parsed commits
 * @returns {Object.<string, CommitsArray>} An object mapping dates to arrays of related commits
 */
function groupByDate(commits) {
  return commits.reduce((acc, c) => {
    if (!acc[c.date]) acc[c.date] = []
    acc[c.date].push(c.message)
    return acc
  }, {})
}

export default groupByDate
