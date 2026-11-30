/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {

    const binarySearch = (left, right) => {
        if (left > right) {
            return undefined
        }

        let middle = Math.floor((left + right) / 2)
        if (nums[middle] == target) {
            return middle
        }
        if (nums[middle] > target) {
            return binarySearch(left, middle - 1)
        } else {
            return binarySearch(middle + 1, right)
        }
    }

    let result = binarySearch(0, nums.length - 1)
    return result === undefined ? -1 : result
};

console.log(search([-1, 0, 3, 5, 9, 12], 9))
console.log(search([-1, 0, 3, 5, 9, 12], 2))
console.log(search([5], 5))