// LeetCode 20 - Valid Parentheses (Easy)
// https://leetcode.com/problems/valid-parentheses/
// Idea: Keep opening brackets in an array (stack).
// When a closing bracket appears, it must match the last opening one.
// Time O(n), space O(n).
function isValid(s) {
  let stack = [];

  for (let i = 0; i < s.length; i++) {
    let ch = s[i];
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else {
      let last = stack.pop();
      if (ch === ")" && last !== "(") return false;
      if (ch === "]" && last !== "[") return false;
      if (ch === "}" && last !== "{") return false;
    }
  }

  return stack.length === 0;
}

console.log(isValid("([])")); // true
