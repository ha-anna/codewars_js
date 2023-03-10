var capitals = function (word) {
  const c = []
  for (let letter in word) {
    let char = word.charCodeAt(letter)
    if(char > 64 && char < 91) c.push(+letter)
  }
  return c
};