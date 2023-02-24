function queueTime(customers, n) {
  const tills = new Array(n).fill(0);
  for (let timeRequired of customers) {
    const shortestTill = tills.indexOf(Math.min(...tills))
    tills[shortestTill] += timeRequired
  }
  return Math.max(...tills)
}