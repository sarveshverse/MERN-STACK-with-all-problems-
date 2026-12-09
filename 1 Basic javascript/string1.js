// Step 1: make a1 with numbers 1 to 100
let a1 = [];
for (let i = 1; i <= 100; i++) {
  a1.push(i);
}

// Step 2: a2 points to the same array as a1
let a2 = a1;
a2.unshift(101); // adds 101 at the start, affects a1 too

// Step 3: a3 is a real copy of a1, so changes to a3 don't affect a1/a2
let a3 = [];
for (let i = 0; i < a1.length; i++) {
  a3.push(a1[i]);
}

// remove last 50 elements from a3
for (let i = 0; i < 50; i++) {
  a3.pop();
}

// Step 4: print all three
console.log("a1:", a1);
console.log("a2:", a2);
console.log("a3:", a3);