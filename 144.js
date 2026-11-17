function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var preorderTraversal = function (root) {
    let stack = []
    let result = []

    let current = root

    while (current || stack.length > 0) {
        while (current) {
            stack.push(current)
            result.push(current.val)
            current = current.left
        }
        current = stack.pop()
        current = current.right
    }

    return result
}
/*
var preorderTraversal = function (root) {
    const result = []

    const traverse = (node) => {
        if (!node) {
            return
        }
        result.push(node.val)
        traverse(node.left)
        traverse(node.right)
    }

    traverse(root)

    return result
};
*/

// [1,2,3,4,5,null,8,null,null,6,7,9]
let root1 =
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
let root2 = null

// [1]
let root3 = new TreeNode(1)

console.log(preorderTraversal(root1)) // [1,2,4,5,6,7,3,8,9]
console.log(preorderTraversal(root2)) // []
console.log(preorderTraversal(root3)) // [1]