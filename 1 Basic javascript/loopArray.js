// const arr=[10,20,30];
// arr.forEach(function(index,value) {
//     console.log(index,value);
// })

// let arr=[10,20,30];

// for (let i = 0; i < arr.length; i++) {
//     console.log(i, arr[i]);
// }

// const arr=[10,20,30];
// for(const value of arr){
//     console.log(value);
// }

// const arr=[10,20,30]
// for (const value of arr) {
//     console.log(value);
// }

const arr=[10,20,30];
const doubled = arr.map ((value) => value*2);
console.log(doubled);

// filter selects values; map transforms the selected values.
const selected = arr.filter(value => value >= 20);
const doubledSelected = selected.map(value => value * 2);
console.log(selected); // [20, 30]
console.log(doubledSelected); // [40, 60]
console.log(arr); // [10, 20, 30] (original unchanged)
