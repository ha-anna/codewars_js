function positiveSum(arr) {
  return arr.filter(num => num > -1).reduce((ac, cv) => ac + cv, 0)
}