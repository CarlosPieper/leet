function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var minDepth = function(root) {
        if (!root) {
        return 0
    }

    function search(left, right) {
        if (!left && !right) {
            return 1
        }

        if (!left) {
            return search(right.left, right.right) + 1
        }

        if (!right) {
            return search(left.left, left.right) + 1
        }

        return Math.min(
            left ? search(left.left, left.right) : 0,
            right ? search(right.left, right.right) : 0
        ) + 1
    }

    return search(root.left, root.right)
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

// [2,null,3,null,4,null,5,null,6]
let root2 =
    new TreeNode(2,
        null,
        new TreeNode(3,
            null,
            new TreeNode(4,
                null,
                new TreeNode(5,
                    null,
                    new TreeNode(6)
                )
            )
        )
    )

//console.log(minDepth(root1)) // 2
console.log(minDepth(root2)) // 5