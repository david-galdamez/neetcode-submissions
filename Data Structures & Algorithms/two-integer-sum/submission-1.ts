class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen = new Map();

        for(let i = 0; i < nums.length; i++) {

            const remaining = target - nums[i];
            
            if(seen.has(remaining)) {
                return [seen.get(remaining), i];
            }

            seen.set(nums[i], i);
        }

        return [-1, -1]
    }
}
