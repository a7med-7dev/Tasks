let fight = {
  round1: {
    me: 10,
    spouse: 5,
  },

  round2: {
    me: 5,
    spouse: 20,
  },

  round3: {
    me: 10,
    spouse: 10,
  },
};

function theWinner(fight) {
  let myWins = 0;
  let spouseWins = 0;

  for (let round in fight) {
    if (fight[round].me > fight[round].spouse) {
      myWins++;
    } else if (fight[round].spouse > fight[round].me) {
      spouseWins++;
    }
  }

  if (myWins > spouseWins) {
    return "ME !";
  } else if (spouseWins > myWins) {
    return "SPOUSE !";
  } else {
    return "NOBODY !";
  }
}

console.log(theWinner(fight));


// this is for who wins in the fight
