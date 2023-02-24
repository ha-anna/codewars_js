function longestSlideDown (pyramid) {
  const sum = []
  pyramid.map((arr, i) => {
    sum.push(arr.map(num => i === pyramid.length - 1 ? num : 0))
  })
  
  for (let i = sum.length - 2; i >= 0; i--) {
    for (let j = 0; j < sum[i].length; j++) {
      sum[i][j] = pyramid[i][j] + Math.max(sum[i+1][j], sum[i+1][j+1])
    }
  }
  return sum[0][0]
}