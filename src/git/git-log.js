import { execSync } from 'child_process'

export const log = execSync(
  "git log --pretty=format: '$H|%ad|%s' --date=short",
).toString()
