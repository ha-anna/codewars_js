function moveZeros(arr) {
  let count = 0
  const res = []
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) count += 1
    else res.push(arr[i])
  }
  for (let i = 0; i < count; i++) res.push(0)
  return res
}