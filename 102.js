function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}
/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
    if (!root) {
        return []
    }

    let current = root
    let result = []
    let queue = []
    let head = 0
    queue.push(current)

    while (head < queue.length) {
        let size = queue.length - head
        let level = []
        for (let i = 0; i < size; i++) {
            current = queue[head++]
            level.push(current.val)
            if (current.left) {
                queue.push(current.left)
            }
            if (current.right) {
                queue.push(current.right)
            }
        }
        result.push(level)
    }

    return result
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

// [1]
let root2 = new TreeNode(1)

// []
let root3 = null

console.log(levelOrder(root1)) // [[3],[9,20],[15,7]]
console.log(levelOrder(root2)) // [[1]]
console.log(levelOrder(root3)) // []
