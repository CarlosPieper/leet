function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}

/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function (nums) {
    const createTree = (items, start, end) => {
        if (start > end) {
            return null
        }
        let middle = Math.floor((start + end) / 2)
        let node = new TreeNode(items[middle])
        node.left = createTree(items, start, middle - 1)
        node.right = createTree(items, middle + 1, end)
        return node
    }

    return createTree(nums, 0, nums.length - 1)
};

const printTree = (root) => {
    let result = []
    let queue = [root]
    while (queue.length > 0) {
        let node = queue.shift()
        if (node) {
            result.push(node.val)
            queue.push(node.left)
            queue.push(node.right)
        }
        else {
            result.push(null)
        }
    }
    while (result.length > 0 && result[result.length - 1] === null) {
        result.pop()
    }
    console.log(result)
}

let nums1 = [-10, -3, 0, 5, 9]
let nums2 = [1, 3]

printTree(sortedArrayToBST(nums1)) // [0,-3,9,-10,null,5] ou [0,-10,5,null,-3,null,9]
printTree(sortedArrayToBST(nums2)) // [3,1] ou [1,null,3]