function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isSymmetric = function (root) {
    if (root == undefined) {
        return false
    }

    function compare(left, right) {
        if (!left && !right) {
            return true
        }
        if (!left || !right || left.val != right.val) {
            return false
        }

        return compare(left.right, right.left) 
            && compare(left.left, right.right) 

    }

    return compare(root.left, root.right)
};

// [1,2,2,3,4,4,3]
let root1 =
    new TreeNode(1,
        new TreeNode(2,
            new TreeNode(3),
            new TreeNode(4)
        ),
        new TreeNode(2,
            new TreeNode(4),
            new TreeNode(3)
        )
    )

// [1,2,2,null,3,null,3]
let root2 =
    new TreeNode(1,
        new TreeNode(2,
            null,
            new TreeNode(3)
        ),
        new TreeNode(2,
            null,
            new TreeNode(3)
        )
    )

console.log(isSymmetric(root1)) // true
console.log(isSymmetric(root2)) // false
