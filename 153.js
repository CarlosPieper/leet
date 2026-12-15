/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
    let left = 0
    let right = nums.length - 1

    while (left <= right) {
        if (left === right || nums[left] < nums[right]) {
            return nums[left]
        }
        let middle = Math.floor((left + right) / 2)
        if (nums[left] <= nums[middle] && nums[right] <= nums[middle]) {
            left = middle + 1
        } else {
            right = middle
            continue
        }
    }
};


console.log(findMin([4, 5, 1, 2, 3])) // 4 > 1, 3 > 1 -- both greater than middle, pick left
console.log(findMin([5, 1, 2, 3, 4])) // 5 > 2, 4 > 2 -- both greater than middle, pick left

console.log(findMin([1, 2, 3, 4, 5])) // 1 < 3, 5 > 3 -- left half
console.log(findMin([2, 3, 4, 5, 1])) // 2 < 4, 1 < 4 -- both less than middle, pick right
console.log(findMin([3, 4, 5, 1, 2])) // 3 < 5, 2 < 5 -- both less than middle, pick right
console.log(findMin([4, 5, 6, 7, 0, 1, 2]))
console.log(findMin([11, 13, 15, 17]))
