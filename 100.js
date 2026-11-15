function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}
/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
var isSameTree = function (p, q) {
    if (!p && !q) {
        return true
    }
    if (!p || !q || p.val != q.val) {
        return false
    }

    return isSameTree(p.left, q.left) 
        && isSameTree(p.right, q.right)
};

// p = [1,2,3], q = [1,2,3]
let p1 =
    new TreeNode(1,
        new TreeNode(2),
        new TreeNode(3)
    )
let q1 =
    new TreeNode(1,
        new TreeNode(2),
        new TreeNode(3)
    )

// p = [1,2], q = [1,null,2]
let p2 =
    new TreeNode(1,
        new TreeNode(2)
    )
let q2 =
    new TreeNode(1,
        null,
        new TreeNode(2)
    )

// p = [1,2,1], q = [1,1,2]
let p3 =
    new TreeNode(1,
        new TreeNode(2),
        new TreeNode(1)
    )
let q3 =
    new TreeNode(1,
        new TreeNode(1),
        new TreeNode(2)
    )

console.log(isSameTree(p1, q1)) // true
console.log(isSameTree(p2, q2)) // false
console.log(isSameTree(p3, q3)) // false
