// A switch statement compares one expression with different cases.
// break stops execution so the next case does not run.
function dayName(dayNumber) {
  switch (dayNumber) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "Invalid day number";
  }
}

console.log(dayName(1)); // Monday
console.log(dayName(7)); // Sunday
console.log(dayName(9)); // Invalid day number
console.log(dayName("1")); // Invalid: switch uses strict equality
