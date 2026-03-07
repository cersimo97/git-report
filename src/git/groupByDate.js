function groupByDate(commits) {
  return commits.reduce((acc, c) => {
    if (!acc[c.date]) acc[c.date] = []
    acc[c.date].push(c.message)
    return acc
  }, {})
}

export default groupByDate
