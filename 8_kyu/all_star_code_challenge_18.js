function strCount(str, letter){  
  const count = str.split("").filter(l => l === letter)
  return count.length
}