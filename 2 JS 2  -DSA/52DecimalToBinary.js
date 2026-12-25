// Convert a non-negative integer to binary using division.
function toBinary(number) {
  if (number === 0) return "0";

  let binary = "";
  while (number > 0) {
    binary = (number % 2) + binary;
    number = Math.floor(number / 2);
  }

  return binary;
}

console.log(toBinary(13)); // 1101
