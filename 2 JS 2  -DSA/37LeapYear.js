// A century year must be divisible by 400 to be a leap year.
function isLeapYear(year) {
  if (year % 400 === 0) {
    return true;
  }
  if (year % 100 === 0) {
    return false;
  }
  return year % 4 === 0;
}
console.log(isLeapYear(2024)); // true
