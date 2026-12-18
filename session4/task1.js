function bomb(test) {
  if (test.toLowerCase().includes("bomb")) {
    return "Duck!!!"
  } else {
    return "There is no bomb, relax"
  }
}

console.log(bomb("There is a Bomb"));


// this is for => "find the bomb"
