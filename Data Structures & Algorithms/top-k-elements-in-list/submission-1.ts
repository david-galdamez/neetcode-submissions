class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
          const freq: Record<number, number> = {};

  for (let i = 0; i < nums.length; i++) {
    if (!freq[nums[i]]) {
      freq[nums[i]] = 0;
    }

    freq[nums[i]] += 1;
  }

  const array_freq: number[][] = new Array(nums.length + 1);
  const result = [];

  for (const [key, value] of Object.entries(freq)) {
    if (!array_freq[value]) {
      array_freq[value] = [];
    }
    array_freq[value].push(parseInt(key));
  }

  for (let i = nums.length; i > 0; i--) {
    const num = array_freq[i];

    if (k === 0) {
      break;
    }

    if (!num || num.length === 0) {
      continue;
    }

    for (let number of num) {
      result.push(number);
      k--;
    }
  }

  return result;

    }
}
