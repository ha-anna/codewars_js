function rgb(r, g, b){
  let hex1 = convert(r)
  let hex2 = convert(g)
  let hex3 = convert(b)
  
  return `${hex1}${hex2}${hex3}`
}


function convert(val) {
  if (val >= 255) {
    return 'FF'
  } else if (val <= 0) {
    return '00'
  } else {
    let r = val.toString(16).toUpperCase()
    if (r.length === 1) {
      return `0${r}`
    } 
    return r
  }
}