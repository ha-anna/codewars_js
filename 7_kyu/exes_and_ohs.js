function XO(str) {
  str = str.split("")
  let x = 0
  let o = 0
  for (let i in str) {
    if(str[i] === 'X' || str[i] === 'x') x++
    if(str[i] === 'O' || str[i] === 'o') o++
  }
  if (x === o) return true
  return false
}

XO('xo')