/**
 * @param {number[]} nums
 * @return {number[]}
 */
//O(n) time O(n) space
/*var productExceptSelf = function (nums) {
    let prefix = new Array(nums.length)
    let postfix = new Array(nums.length)
    let output = new Array(nums.length)

    for (let i = 0; i < nums.length; i++) {
        iEnd = nums.length - 1 - i
        prefix[i] = (i > 0 ? prefix[i - 1] : 1) * nums[i]
        postfix[iEnd] = (iEnd < nums.length - 1 ? postfix[iEnd + 1] : 1) * nums[iEnd]
    }
    for (let i = 0; i < nums.length; i++) {
        let prefix = (i > 0 ? prefix[i - 1] : 1)
        let postfix = (i < nums.length - 1 ? postfix[i + 1] : 1)
        output[i] = prefix * postfix
    }

    return output
};
*/

//O(n) time O(1) space
var productExceptSelf = function (nums) {
    let output = new Array(nums.length)
    output[0] = 1

    for (let i = 1; i < nums.length; i++) {
        output[i] = output[i - 1] * nums[i - 1]
    }
    let post = 1
    for (let i = nums.length - 1; i >= 0; i--) {
        output[i] *= post
        post *= nums[i]
    }

    return output
};

console.log(productExceptSelf([1, 2, 3, 4]))