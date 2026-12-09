class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums: number[]): number[] {
    const result = new Array(nums.length);
    let pre = 1;
    result[0] = 1;
    let post = 1;

    for (let i = 0; i < nums.length - 1; i++) {
      pre *= nums[i];
      result[i + 1] = pre;
    }

    for (let i = nums.length - 1; i > 0; i--) {
      post *= nums[i];
      result[i - 1] *= post;
    }

    return result;
  }
}
