function validSolution(arr) {
  const horizontalArr = arr
  
  const sumOfSquares = []
  const allSquares = [squares(horizontalArr, 1, 0),
                    squares(horizontalArr, 1, 3),
                    squares(horizontalArr, 1, 6),
                    squares(horizontalArr, 4, 0),
                    squares(horizontalArr, 4, 3),
                    squares(horizontalArr, 4, 6),
                    squares(horizontalArr, 7, 0),
                    squares(horizontalArr, 7, 3),
                    squares(horizontalArr, 7, 6)]
  
    for (let i = 0; i < arr.length; i++) {
    let sum = allSquares[i].reduce((ac, cv) => ac + cv, 0)
    sumOfSquares.push(sum)
  }
  
  for (let i = 0; i < sumOfSquares.length; i++) {
    if(sumOfSquares[i] !== 45) return false
  }
  return true
  }

function squares(arr, numI, numK) {
  const arrOfSquares = []
  let arrOfThree = []
  for (let i = numI; i <= numI +2; i++) {
    let temp = []
    for (let k = numK; k <= numK +2; k++) {
        temp.push(arr[i-1][k])
    }
    arrOfThree.push(temp)
  }
  arrOfSquares.push(arrOfThree.flat())
  arrOfThree = []
  return arrOfSquares.flat()
}