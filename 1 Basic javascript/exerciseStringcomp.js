/*
let a = " zzzzzzzz";
let b = 'Z';
console.log(a < b); //true

a = '18181';
b = ' ';
console.log(a < b); //false

a = 'llll  a  a a ';
b = '    papapappa 11';
console.log(a < b); //false

a = `aaaaaaaaa`;
b = '999999';
console.log(a < b); //false

a = 111;
b = '12';
console.log(a < b); //false

a = '}}}}}';
b = 'aA';
console.log(a < b); //false

a = 'ppp';
b = 'PPP';
console.log(a < b); //false

a = ')))';
b = " ";
console.log(a < b); //false 
*/

//let a = 10;

// check if its a leap year if yes print "Its a leap year" otherwise print " Not leap Year"

// if its a leap year and is divisible by 10 print " Its divisible by 10" otherwise print " and if its leap year and  not divisible by 10 print "Not divisible by 10"

// check is a is even number or odd number and print "even or Odd"

let a = 10;

// Check leap year
if ((a % 4 === 0 && a % 100 !== 0) || (a % 400 === 0)) {
  console.log("Its a leap year");
  
  // Nested check: divisible by 10
  if (a % 10 === 0) {
    console.log("Its divisible by 10");
  } else {
    console.log("Not divisible by 10");
  }
} else {
  console.log("Not leap Year");
}

// Check even or odd
if (a % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}
