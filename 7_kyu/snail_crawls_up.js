function snail(column, day, night) {
  let days = 1
  do {
    column -= day
    if(column <= 0) return days
    column += night
    days++
  } while (column > 0)
}