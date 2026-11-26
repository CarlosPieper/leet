function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxDepth = function (root) {
    if (!root) {
        return 0
    }

    if (!root.left && !root.right) {
        return 1
    }

    return Math.max(
        1 + maxDepth(root.left),
        1 + maxDepth(root.right)
    )
};

// [3,9,20,null,null,15,7]
let root1 =
    new TreeNode(3,
        new TreeNode(9),
        new TreeNode(20,
            new TreeNode(15),
            new TreeNode(7)
        )
    )

// [1,null,2]
let root2 =
    new TreeNode(1,
        null,
        new TreeNode(2)
    )

console.log(maxDepth(root1)) // 3
console.log(maxDepth(root2)) // 2
