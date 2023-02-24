function longestConsec(strarr, k) {
  if (k <= 0 || k > strarr.length || strarr.length === 0) return ""
  const res = []
  
  for (let i = 0; i < strarr.length; i++) {
    res.push(strarr.slice(i, k).join(""))
    k++
  }
  
  return res.reduce((a, b) => a.length >= b.length ? a : b, '');
}