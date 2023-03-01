function findEvenIndex(arr){
  let sum = 0, leftSum = 0
  
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i]
  }
  
  for (let k = 0; k < arr.length; k++) {
    sum -= arr[k]
    
    if (leftSum === sum) return k 
    leftSum +=arr[k]
  }
  return -1
}