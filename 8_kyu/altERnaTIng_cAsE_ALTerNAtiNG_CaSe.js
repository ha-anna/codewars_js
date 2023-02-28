String.prototype.toAlternatingCase = function () {
  const switched = this.split('').map(function(c){
    return c === c.toUpperCase()
    ? c.toLowerCase()
    : c.toUpperCase()
  }).join('')
  return switched
}