class TreeNode {
    constructor(val, left, right) {
        this.val = (val === undefined ? 0 : val);
        this.left = (left === undefined ? null : left);
        this.right = (right === undefined ? null : right);
    }
}

//trivial: recursive
/*
var inorderTraversal = function (root) {
    let arr = []
    preOrder(root, arr)
    return arr
};

var inOrder = function (node, arr) {
    if (!node) {
        return
    }
    inOrder(node.left, arr)
    arr.push(node.val)
    inOrder(node.right, arr)
}
*/

/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var inorderTraversal = function (root) {
    let stack = []
    let result = []

    let current = root

    while (current || stack.length > 0) {
        while (current) {
            stack.push(current)
            current = current.left
        }
        current = stack.pop()
        result.push(current.val)
        current = current.right
    }

    return result
};
