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
    const key = array.join(",");
    if (!anagrams[key]) {
      anagrams[key] = [];
    }
    anagrams[key].push(string);
  }

  return Object.values(anagrams);

    }
}
