/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
    let k = nums.length;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] == val) {
            for (let j = i; j < nums.length; j++) {
                if (nums[j] != val) {
                    nums[i] = nums[j]
                    nums[j] = val
                    break;
                }
            }
        }

        if (nums[i] == val) {
            k--
        }
    }

    return k;
};

let nums = [0, 1, 2, 2, 3, 0, 4, 2], val = 2
console.log(removeElement(nums, val))