const number=function(array){
  console.log(array)
  if (!array || array.length === 0) return array
  return array.map((num, index) => `${index +1}: ${num}` )
}