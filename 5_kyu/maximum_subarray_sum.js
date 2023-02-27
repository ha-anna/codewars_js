var maxSequence = function(arr){
  let maxSum = arr[0]
  let currentSum = 0
  if (arr.length <= 0) return 0
  
  for (let n in arr) {
    if (currentSum < 0) {
      currentSum = 0
    }
    currentSum += arr[n]
    maxSum = Math.max(maxSum, currentSum)
  }
  return (maxSum <= 0) ? 0 : maxSum
}