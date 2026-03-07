function parseLog(log) {
  return log.split('\n').map(line => {
    const [hash, date, message] = line.split('|')

    return { hash, date, message }
  })
}

export default parseLog
