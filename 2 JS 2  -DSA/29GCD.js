// Find the greatest common divisor of two positive integers.
function gcd(a, b) {
  let answer = 1;
  for (let i = 1; i <= a && i <= b; i++) {
    if (a % i === 0 && b % i === 0) {
      answer = i;
    }
  }
  return answer;
}
console.log(gcd(12, 18)); // 6
