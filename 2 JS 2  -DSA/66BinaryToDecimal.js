// Convert a string of binary digits into a decimal number.
function binaryToDecimal(binary) {
  let result = 0;
  for (let i = 0; i < binary.length; i++) {
    result = result * 2 + Number(binary[i]);
  }
  return result;
}

console.log(binaryToDecimal("1011")); // 11
