function sumMix(x){
  return x.map(num => +num).reduce((ac, cv) => ac+cv, 0)
}