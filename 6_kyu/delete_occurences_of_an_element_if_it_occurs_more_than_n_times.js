function deleteNth(arr, n) {
  const res = []
  
  for (let i = 0; i < arr.length; i++) {
    if(countNum(res, arr[i]) < n) {
      res.push(arr[i])
    }
  }
  return res
}

function countNum(array, num) {
  let count = 0
  for (let i = 0; i < array.length; i++) {
    if(array[i] === num) count ++
  }
  return count
}