function encode(str){
  const code = (letter) => {
  const charCode = letter.charCodeAt();
    return (charCode % 2 === 0) ? "1" : "0"
  }
  str = str.toLowerCase();
  return str.replace(/[a-z]/g, code);
}