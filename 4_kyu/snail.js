const snail = function(array) {
  const l = array.length
  const top = array[0]
  const middle = array.slice(1, l - 1).map(row => row.slice(1, row.length - 1))
  const bottom = l > 1 ? array[l - 1].reverse() : []
  const right = array.slice(1, l - 1).map(row => row[row.length - 1])
  const left = array.slice(1, l -1).reverse().map(row => row[0])
  const inside = middle.length > 0 ? snail(middle) : []
  
  return [top,
         right,
         bottom,
         left,
         inside
         ].flat()
}