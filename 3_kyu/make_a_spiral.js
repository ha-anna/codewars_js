function spiralize(n) {
  const matrix = Array(n)
    .fill(Array(n)
      .fill(0))
        .map((x, row) => 
          x.map((y, col) => {
          return +(
          (row < n / 2 && row % 2 === 0 && col >= row - 2 && col <= n - row - 1) ||
          ((n-col) % 2 === 1 && row > n - col - 1 && row <= col) ||
          ((n-row) % 2 === 1 && col > n - row - 1 && col < row) ||
          (col % 2 === 0 && row > col + 1 && row < n - col)
          )
        }))
  return matrix
}