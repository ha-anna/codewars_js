function VigenèreCipher(key, abc) {
  this.encode = function (str) {
    let encodeStr = ''
    for (let i in str) {
      let c = str[i]
      let k = key[i % key.length]
      if (abc.indexOf(c) >= 0) {
        encodeStr += abc[(abc.indexOf(c) + abc.indexOf(k)) % abc.length]
      } else {
        encodeStr += c
      }
    }
    return encodeStr
  };
  this.decode = function (str) {
    let decodeStr = ''
    for (let i in str) {
      let z = str[i]
      let k = key[i % key.length]
      if (abc.indexOf(z) >= 0) {
        const index = (abc.indexOf(z) + abc.length - abc.indexOf(k)) % abc.length
        let c = abc[index]
        decodeStr += c
      } else {
        decodeStr += z
      }
    }
    return decodeStr
  };
}