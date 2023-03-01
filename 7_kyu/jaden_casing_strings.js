String.prototype.toJadenCase = function () {
  return this.replace(/^.|\s\S/g, l => l.toUpperCase())
};