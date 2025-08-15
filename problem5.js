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

console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([]));
console.log(resultReport([99]));
console.log(resultReport([99, 87, 67, 12, 87]));
console.log(resultReport(100));
