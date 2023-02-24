function countPositivesSumNegatives(input) {
  if (input === null || input.length === 0) return []
  const p = []
  const n = []
  for(let i = 0; i < input.length; i++) {
    if(input[i] > 0) p.push(input[i])
    if(input[i] < 0) n.push(input[i])
  }
  const nSum = n.reduce((ac, cv) => ac + cv, 0)
  const pLen = p.length
  return [pLen, nSum]
}