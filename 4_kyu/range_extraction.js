function solution(list){
  let res = ""
  let isRange = false

  for (let i = 0; i < list.length; ++i) {
    if (list[i + 1] !== list[i] + 1) {
      if (isRange) { 
        res += (list[i] === list[i - 2] + 2) ? "-" : ","
      }
      res += list[i] + ","
      isRange = false
    } else if (!isRange) {
      res += list[i]
      isRange = true
    }
  }
  return res.slice(0, -1)
}