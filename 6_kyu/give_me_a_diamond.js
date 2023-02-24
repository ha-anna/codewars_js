function diamond(n){
  if (n % 2 === 0 || n <= 0) return null
  
  return new Array(n).fill('').map((el, i) => {
    const midI = Math.floor(n / 2);
    const indent = Math.abs(i - midI)
    const astNum = n - indent * 2
    return Array(indent + 1).join(' ') + Array(astNum + 1).join('*')
  }).join('\n') + '\n'
}