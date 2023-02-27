function barTriang(A,B,C) {
  const x0 = ((A[0] + B[0] + C[0])/3.0).toFixed(4)
  const y0 = ((A[1] + B[1] + C[1])/3.0).toFixed(4)
  return [+x0, +y0]
}