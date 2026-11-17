function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var postorderTraversal = function (root) {
    if (!root) {
        return []
    }
    let stack = []
    let stack2 = []
    let result = []

    let current = root

    stack.push(current)

    while (stack.length > 0) {
        current = stack.pop()
        stack2.push(current.val)
        if (current.left) {
            stack.push(current.left)
        }
        if (current.right) {
            stack.push(current.right)
        }
    }

    while (stack2.length > 0) {
        result.push(stack2.pop())
    }

    return result
};

// [1,null,2,3]
let root1 =
    new TreeNode(1,
        null,
        new TreeNode(2,
            new TreeNode(3)
        )
    )

// [1,2,3,4,5,null,8,null,null,6,7,9]
let root2 =
    new TreeNode(1,
        new TreeNode(2,
            new TreeNode(4),
            new TreeNode(5,
                new TreeNode(6),
                new TreeNode(7)
            )
        ),
        new TreeNode(3,
            null,
            new TreeNode(8,
                new TreeNode(9)
            )
        )
    )

// []
let root3 = null

// [1]
let root4 = new TreeNode(1)

console.log(postorderTraversal(root1)) // [3,2,1]
console.log(postorderTraversal(root2)) // [4,6,7,5,2,9,8,3,1]
console.log(postorderTraversal(root3)) // []
console.log(postorderTraversal(root4)) // [1]