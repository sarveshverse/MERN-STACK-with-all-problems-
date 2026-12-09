let a;
let b = null;
let c = "10";
let d = 5;
let e = "";
let f = "0";

console.log(!a || b || e || c);

console.log(!(c == 10));
console.log(!!(c === 10));
console.log(!(!e));

console.log(c + d);
console.log(c - d);
console.log(c * d);

console.log(c == d + 5);
console.log(c === d + 5);

let x = !a && (b || e) || d;
console.log(x);

let y = c && d && !e && 100;
console.log(y);

let z = !c || e || (d && "JS");
console.log(z);

console.log(!(10 && "Hello" && 0));

console.log(!!(0 || "" || null || "JavaScript"));

console.log(!("false" && false) || !!"0");

console.log((c > d) && !(d > c));

console.log((c == 10) && (d !== "5") || !e);

console.log((c === "10" || d > 10) && !b);

console.log("20" - 5 + "10");

console.log("20" + 5 - 10);

console.log(!("10" - 10) || ("5" * 2 === 10));

console.log(!!("5" + 5) && !(5 === "5"));

console.log((!a && !b) || (!e && c));

console.log(!(a || b) && (c && d));

console.log(!c && d || e && "Hello");

console.log((c && !e) || (b && d) || !f);

console.log(!(c == "10") || (d < c && !!e));