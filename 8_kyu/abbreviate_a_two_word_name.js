function abbrevName(name){
  const ar = name.toUpperCase().split(" ")
  return `${ar[0][0]}.${ar[1][0]}`
}