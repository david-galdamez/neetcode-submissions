class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
  isValid(s: string): boolean {

    const stack = [];

    for (let i = 0; i < s.length; i++) {
      if (s[i] === ")") {
        if (stack[stack.length - 1] === "(") {
          stack.pop();
          continue;
        } else {
          return false
        }
      }

      if (s[i] === "]") {
        if (stack[stack.length - 1] === "[") {
          stack.pop();
          continue;
        } else {
          return false
        }
      }

      if (s[i] === "}") {
        if (stack[stack.length - 1] === "{") {
          stack.pop();
          continue;
        } else {
          return false
        }
      }

      stack.push(s[i]);
    }

    return stack.length === 0;
  }
}
