//arrayName.sort();
//syntaxx

/*let arr = [null,undefined,0,9,"kkkk","ppp","0","9",'a a a a'];
arr.sort();
console.log(arr);*/


let arr=[2,4,3,1994,3,28292,27272,26474];

function compare (a,b){
    return a-b;
}
arr.sort(compare);
console.log(arr);

// .sort() modifies its array. Use a copy to keep the original unchanged.
// Without a numeric comparator, values are sorted as strings (10 before 2).
const originalScores = [10, 2, 30, 4, 2];
const ascendingScores = [...originalScores].sort((a, b) => a - b);
const descendingScores = [...originalScores].sort((a, b) => b - a);

console.log("Original:", originalScores); // [10, 2, 30, 4, 2]
console.log("Ascending:", ascendingScores); // [2, 2, 4, 10, 30]
console.log("Descending:", descendingScores); // [30, 10, 4, 2, 2]
