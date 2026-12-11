class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
  longestConsecutive(nums: number[]): number {
    const set = new Set(nums);
    let longest = 0;
    let count = 1;

    for (let num of nums) {
      if (!set.has(num - 1)) {
        while(set.has(num + count)) {
            count++;
        }
        longest = Math.max(longest, count);
        count = 1;
      }
    }

    return longest;
  }
}
