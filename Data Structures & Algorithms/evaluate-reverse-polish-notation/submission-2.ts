class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
  evalRPN(tokens: string[]): number {
    const stack: number[] = [];
    for (const tok of tokens) {
      if (tok === "+") {
        const r = stack.pop()!;
        const l = stack.pop()!;
        stack.push(r + l);
      } else if (tok === "-") {
        const r = stack.pop()!;
        const l = stack.pop()!;
        stack.push(l - r);
      } else if (tok === "*") {
        const r = stack.pop()!;
        const l = stack.pop()!;
        stack.push(r * l);
      } else if (tok === "/") {
        const r = stack.pop()!;
        const l = stack.pop()!;
        stack.push(Math.trunc(l / r));
      } else {
        stack.push(parseInt(tok));
      }
    }

    return stack.pop()!;
  }
}
