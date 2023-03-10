function generateHashtag (str) {
  str = str.trim()
  if (!str) return false
  const arr = str.split(' ')
  const res = []
  for (let i = 0; i < arr.length; i++) {
    if (arr.join('').length >= 140) return false
    if(!arr[i]) continue
    else res.push(arr[i][0].toUpperCase() + arr[i].slice(1).toLowerCase())
  }
  return '#' + res.join('')
}