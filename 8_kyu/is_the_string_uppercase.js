String.prototype.isUpperCase = function() {
  const s = Object.values(this).join("")
  return (s === s.toUpperCase())
}