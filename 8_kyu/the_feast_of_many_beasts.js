function feast(beast, dish) {
  const beastChar = {start: beast[0], end: beast[beast.length -1]}
  const dishChar = {start: dish[0], end: dish[dish.length -1]}
  if(beastChar.start === dishChar.start && beastChar.end === dishChar.end) return true
  return false
}