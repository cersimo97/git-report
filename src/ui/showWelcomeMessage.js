import boxen from 'boxen'
import { cyan } from 'colorette'

function showWelcomeMessage() {
  console.log()
  console.log(
    boxen(cyan('  GIT-REPORT  '), {
      borderStyle: 'singleDouble',
      borderColor: 'cyan',
    }),
    '\n',
  )
}

export default showWelcomeMessage
