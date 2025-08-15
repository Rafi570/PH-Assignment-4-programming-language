function totalFine(fare) {
  // You have to write your code here

  if (typeof fare !== "number" || fare <= 0 || Array.isArray(fare)) {
    return "Invalid";
  } else {
    return fare + fare * (20 / 100) + 30;
  }
}



function  onlyCharacter( str ) {
          // You have to write your code here


          if (typeof str !=="string"){
            return "Invalid"
          }
          else{
           let  ans=str.split(" ")
            return ans.join("").toUpperCase()

          }
}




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




function isSame(arr1, arr2) {
  // You have to write your code here
  if (Array.isArray(arr1) === false || Array.isArray(arr2) === false) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}



function resultReport(marks) {
  // You have to write your code here
  if (Array.isArray(marks) !== true) {
    return "Invalid";
  }
  let result = { finalScore: 0, pass: 0, fail: 0 };

  for (let i = 0; i < marks.length; i++) {
    if (marks[i] < 40) {
      result.fail++;
    } else {
      result.pass++;
    }
  }
  let sum = 0;
  for (let j = 0; j < marks.length; j++) {
    sum += marks[j];
  }
  if (sum === 0) {
    result.finalScore = 0;
  } else {
    result.finalScore = Math.round(sum / marks.length);
  }

  return result;
}
