class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
          let anagrams: Record<string, string[]> = {};

  for (let string of strs) {
    let array = new Array(26).fill(0);
    for (let i = 0; i < string.length; i++) {
      array[string[i].charCodeAt(0) - 97] += 1;
    }
    if (!anagrams[array.toString()]) {
      anagrams[array.toString()] = [];
    }
    anagrams[array.toString()].push(string);
  }

  return Array.from(Object.values(anagrams));

    }
}
