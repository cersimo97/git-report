import { green, red } from 'colorette'
import ora from 'ora'

/**
 * Wraps a function with spinner message
 * @template T
 * @param {string} message - Message to be displayed by the spinner
 * @param {() => Promise<T> | T} task - Function to be executed
 * @param {import('ora').Options} spinnerOptions - Spinner options
 * @returns {Promise<T>} - Result of the task (if present)
 */
export async function runTask(message, task, spinnerOptions = {}) {
  const dottedMessage = `${message}...`
  const spinner = ora(spinnerOptions).start(dottedMessage)

  try {
    const result = await task()
    spinner.succeed(`${dottedMessage} ${green('Done')}`)
    return result
  } catch (err) {
    spinner.fail(`${dottedMessage} ${red('Failed')}`)
    throw err
  }
}
