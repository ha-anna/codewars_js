var uniqueInOrder=function(input){
  if (typeof input === 'string') input = input.split("")
  const res = []
  for (let i = 0; i < input.length; i++) {
    if (input[i] !== input[i+1]) res.push(input[i])
  }
  
  return res
}