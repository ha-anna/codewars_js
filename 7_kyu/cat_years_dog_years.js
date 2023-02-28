const ownedCatAndDog = function(ownedCat, ownedDog) {
  let catToHuman = 0
  let dogToHuman = 0
  if(ownedCat === 15 || (ownedCat < 24 && ownedCat > 15)) catToHuman++
  if(ownedDog === 15 || (ownedDog < 24 && ownedDog > 15)) dogToHuman++
  if(ownedCat - 24 === 0) catToHuman +=2
  if(ownedDog - 24 === 0) dogToHuman += 2
  if(ownedCat > 24) {
    ownedCat -= 24
    catToHuman += 2
    catToHuman += ownedCat / 4
  }
  if(ownedDog > 24) {
    ownedDog -= 24
    dogToHuman += 2
    dogToHuman += ownedDog / 5
  }
  
  return [Math.floor(catToHuman), Math.floor(dogToHuman)]
}