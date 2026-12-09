// let arr = [1, 2, 3, 4, 5];
// let reverseArr = arr.reverse();
// console.log(reverseArr); // [5, 4, 3, 2, 1]

let arr = [1, 2, 3, 4, 5];
let reversedCopy = [...arr].reverse();
console.log(arr);          // [1, 2, 3, 4, 5]  (unchanged)
console.log(reversedCopy); // [5, 4, 3, 2, 1]