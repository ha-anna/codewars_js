function highAndLow(numbers){
  const ar = numbers.split(" ")
  for (let i = 0; i < ar.length; i++) {
    ar[i] = ar[i] * 1
  }
  return `${Math.max(...ar)} ${Math.min(...ar)}`
}