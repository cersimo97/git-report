import boxen from 'boxen'
import { cyan } from 'colorette'

function showWelcomeMessage() {
  const tagLine = `Analyze your repository history and generate insights
using a local language model.`
  const title = 'GIT-REPORT'
  const message = [title, tagLine].join('\n')

  process.stdout.write('\n')
  console.log(
    boxen(cyan(message), {
      borderStyle: 'singleDouble',
      borderColor: 'cyan',
      padding: { left: 1, right: 1 },
    }),
  )
  process.stdout.write('\n')
}

export default showWelcomeMessage
