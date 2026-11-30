/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    nums.sort((a, b) => a - b)
    const result = []

    for (let i = 0; i < nums.length - 2; i++) {
        if (nums[i] > 0) {
            break
        }

        if (i > 0 && nums[i] === nums[i - 1]) {
            continue
        }

        let left = i + 1, right = nums.length - 1
        while (left < right) {
            let sum = nums[i] + nums[left] + nums[right]
            if (sum < 0) {
                left++
            } else if (sum > 0) {
                right--
            }
            else {
                result.push([nums[i], nums[left], nums[right]])
                left++
                right--
                while (left < right && nums[left] === nums[left - 1]) {
                    left++
                }
            }
        }
    }

    return result
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]))
console.log(threeSum([0, 1, 1]))
console.log(threeSum([0, 0, 0]))
console.log(threeSum([1, 2, -2, -1]))
