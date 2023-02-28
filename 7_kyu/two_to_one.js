function longest(s1, s2) {
  const res = []
  const arr = s1.concat(s2).split("").sort()
  
  arr.reduce((prev, curr) => {
    if (curr !== prev) {
      res.push(curr)
      return curr
    } else {
      return prev
    }
  }, 0)
  return res.join("")
}