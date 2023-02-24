function solve(s) {
  const counter = {uppercase: 0, lowercase: 0, numbers: 0, specialChar: 0}
  
  for (let i = 0; i < s.length; i++) {
    let char = s.charCodeAt(i)
    if (char >= 48 && char < 58) {
      counter.numbers += 1 
    } else if (char >= 65 && char < 91) {
      counter.uppercase += 1
    } else if (char >= 97 && char < 123) {
      counter.lowercase += 1
    } else {
      counter.specialChar += 1
    }
  }
  return Object.values(counter)
}