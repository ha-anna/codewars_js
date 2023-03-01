function removeExclamationMarks(s) {
  return s.split('').filter(l => l !== '!').join("")
}