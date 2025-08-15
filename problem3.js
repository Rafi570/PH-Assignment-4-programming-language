function bestTeam(player1, player2) {
  // You have to write your code here

  if (
    typeof player1 !== "object" ||
    typeof player2 !== "object" ||
    Array.isArray(player1) === true ||
    Array.isArray(player2) === true
  ) {
    return "Invalid";
  } else {
    let win1 = player1.cardR + player1.foul + player1.cardY;
    let win2 = player2.cardR + player2.foul + player2.cardY;
    if (win1 == win2) {
      return "Tie";
    }
    if (win1 < win2) {
      return player1.name;
    } else {
      return player2.name;
    }
  }
}

console.log(
  bestTeam(
    { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
    { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
  )
);
console.log(
  bestTeam(
    { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
    { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
  )
);
console.log(
  bestTeam(
    { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
    { name: "France", foul: 10, cardY: 2, cardR: 1 }
  )
);
console.log(
  bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France")
);
console.log(
  bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, ["France"])
);
