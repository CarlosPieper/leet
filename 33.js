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
        
        if (nums[left] <= nums[middle]) {
            if (nums[middle] >= target && nums[left] <= target) {
                return binarySearch(left, middle)
            }
            else {
                return binarySearch(middle + 1, right)
            }
        } else if (nums[middle + 1] <= target && nums[right] >= target) {
            return binarySearch(middle + 1, right)
        }
        else {
            return binarySearch(left, middle)
        }
    }

    let result = binarySearch(0, nums.length - 1)

    return result == undefined ? -1 : result

};



console.log(search([4, 5, 6, 7, 0, 1, 2], 0))
console.log(search([4, 5, 6, 7, 0, 1, 2], 3))
console.log(search([6, 7, 0, 1, 2, 4, 5], 7))