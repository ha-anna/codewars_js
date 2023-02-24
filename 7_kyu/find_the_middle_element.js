function gimme (triplet) {
  const sort = [...triplet].sort((a, b) => a - b)
  return triplet.indexOf(sort[1])
}