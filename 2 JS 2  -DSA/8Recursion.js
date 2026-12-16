// function demo(n) {
//     if (n === 0) {
//         return;
//     }
//     console.log(n)

//     demo(n - 1);
// }
// demo(5);

// sarvesh(150);
// function sarvesh(n){
//     if (n===160){
//         return;
//     }
//     console.log(n);
//     sarvesh(n+1);
// }

// Sum integers from 1 to n (small non-negative integers only).
// Base case stops recursion; each call reduces n by one.
function sumTo(n) {
  if (n === 0) return 0;
  return n + sumTo(n - 1);
}

// sumTo(3) = 3 + 2 + 1 + 0
console.log(sumTo(3)); // 6
console.log(sumTo(0)); // 0
// Time: O(n), auxiliary space: O(n) for the call stack.
