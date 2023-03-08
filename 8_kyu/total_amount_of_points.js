function points(games) {
  const scores = games.map(game => game.split(":").map(num => parseInt(num)))
  let points = 0
  for (let i = 0; i < scores.length; i++) {
    if(scores[i][0] > scores[i][1]) {
      points += 3
    } else if (scores[i][0] === scores[i][1]) {
      points ++
    }
  }
  return points
}