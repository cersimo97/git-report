import { execSync } from 'child_process'

/**
 * Executes git log command
 * @returns {string} Raw git log terminal output
 */
function getLog() {
  try {
    return execSync(
      `git log --pretty=format:"%h|%ad|%s" --date=short`,
    ).toString()
  } catch (err) {
    console.error(err)
    throw new Error('Error occurred while getting git log')
  }
}

export default getLog
