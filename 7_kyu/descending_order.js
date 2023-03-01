function descendingOrder(n){
  if (n < 10) return n
  const numArr = n.toString().split("").map(num => num * 1)
  return +numArr.sort().reverse().join('')
}