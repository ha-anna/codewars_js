Array.prototype.sameStructureAs = function (other) {
  if(!Array.isArray(this) || !Array.isArray(other) || this.length !== other.length) return false
  
  for (let i in this) {
    if (Array.isArray(this[i]) && Array.isArray(other[i])) {
        if (!this[i].sameStructureAs(other[i])) return false
      } else if (Array.isArray(this[i]) && !Array.isArray(other[i])) {
        return false
      } else if (!Array.isArray(this[i]) && Array.isArray(other[i])) {
        return false
      }
    }
    return true
};