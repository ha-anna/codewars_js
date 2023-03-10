String.prototype.camelCase=function(){
  const s = this.toString()
  if (s === "") return ""
  return s.trim().split(" ").map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("")
}