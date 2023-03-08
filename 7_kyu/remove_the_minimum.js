function removeSmallest(numbers) {
  const i = numbers.indexOf(Math.min(...numbers))
  const res = numbers.slice();
  if (i > -1) {
    res.splice(i, 1)
  }
  return res
}