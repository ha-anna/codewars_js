function rot13(message){
  const rot13 = (letter) => {
    const charCode = letter.charCodeAt();
    let switched
    if(charCode > 64 && charCode < 91) {
      switched = ((charCode + 13) <= 90) ? charCode + 13 : (charCode + 13) % 90 + 64
    } else {
      switched = ((charCode + 13) <= 122) ? charCode + 13 : (charCode + 13) % 122 + 96
    }
    return String.fromCharCode(switched)
  }
  return message.replace(/[a-zA-Z]/g, rot13);
}