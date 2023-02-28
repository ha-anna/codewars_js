function caesarEncode(phrase, shift) {
  const arr = phrase.split(" ")
  let key = shift
  if (key > 26) {
    key = key % 26
  }
  const res = []
  
const rot = (letter) => {
    if (letter.charCodeAt() === 122) {
      return String.fromCharCode(
      ((96 + key) <= 122) ? 96 + key : (96 + key) % 122 + 96)
    } else {
    if (key > 26) {
      key = key % 26
    }
    const charCode = letter.charCodeAt();
    return String.fromCharCode(
      ((charCode + key) <= 122) ? charCode + key : (charCode + key) % 122 + 96)
      }
    }
  
  for (let i = 0; i < arr.length; i++) {
    let word = arr[i].replace(/[a-z]/g, rot)
    res.push(word)
    key = key + 1
  }
  
  return res.join(" ")
}