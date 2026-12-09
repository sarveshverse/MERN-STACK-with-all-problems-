// Step 1: Total days we want to convert
let totalDays = 1000;

// Step 2: How many whole Years fit inside totalDays?
// (1 Year = 300 Days)
let years = Math.floor(totalDays / 300);

// Step 3: What's left after removing the Years part?
let leftAfterYears = totalDays % 300;

// Step 4: How many whole Months fit inside what's left?
// (1 Month = 30 Days)
let months = Math.floor(leftAfterYears / 30);

// Step 5: Whatever remains is leftover Days
let days = leftAfterYears % 30;

// Step 6: Print the result
console.log(years + " Years, " + months + " Months, " + days + " Days");



//Test with totalDays = 1000:

//years = Math.floor(1000 / 300) → 3 (uses 900 days)
//leftAfterYears = 1000 % 300 → 100
//months = Math.floor(100 / 30) → 3 (uses 90 days)
//days = 100 % 30 → 10
//Output: "3 Years, 3 Months, 10 Days"

//Same two ideas as before, applied twice:

//Math.floor(a / b) → how many whole b fit inside a
//a % b → what's left after taking those out

//First pass divides by 300 (Year size), second pass divides by 30 (Month size) using whatever remained.