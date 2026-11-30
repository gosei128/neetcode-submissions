class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let res = {}
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] in res) {
                res[nums[i]] += 1
            }
            else {
                res[nums[i]] = 1
            }
        }

        return Object.entries(res).sort((a, b) => b[1] - a[1]).splice(0, k).map(pair => Number(pair[0]))
    }
}
