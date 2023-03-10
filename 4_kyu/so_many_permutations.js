function permutations(string) {
  if (string.length < 2) return [string]
  const res = []
  for (let i = 0; i < string.length; i++) {
    let char = string[i]
    let remChar = string.slice(0, i) + string.slice(i+1, string.length)
    for (let permutation of permutations(remChar)) {
      if (res.indexOf(char + permutation) === -1) res.push(char + permutation)
    }
  }
  return res
}