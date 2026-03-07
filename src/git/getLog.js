import { execSync } from 'child_process'

function getLog() {
  return execSync(`git log --pretty=format:"%h|%ad|%s" --date=short`).toString()
}

export default getLog
