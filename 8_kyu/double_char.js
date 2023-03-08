function doubleChar(str) {
  const res = []
  str.split("").forEach(i => res.push(i.repeat(2)))
  return res.join("")
}