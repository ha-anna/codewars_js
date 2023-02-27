function count (string) {  
  let res={};
  string.split('').map(char => res[char] = res[char]+1 || 1)
  return res;
}