function findOdd(A) {
  if (A.length === 1) return A[0]
  return A.find((item) => A.filter(el => el == item).length % 2)
}