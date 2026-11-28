/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {
    let map = new Map()

    for (let i = 0; i < nums.length; i++) {
        let num = map.get(nums[i]) || 0
        map.set(nums[i], ++num)
    }

    const buckets = Array.from({ length: nums.length + 1 }, () => [])
    for (const [num, freq] of map) {
        buckets[freq].push(num)
    }

    const res = []
    for (let f = buckets.length - 1; f >= 0 && res.length < k; f--) {
        res.push(...buckets[f])
    }

    return res
};

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2))
console.log(topKFrequent([1], 1))
console.log(topKFrequent([1, 2, 1, 2, 1, 2, 3, 1, 3, 2], 2))