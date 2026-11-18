function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val)
    this.left = (left === undefined ? null : left)
    this.right = (right === undefined ? null : right)
}

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function (root) {
    if (!root || (!root.left && !root.right)) {
        return true
    }

    let balanced = true;

    const traverse = (node) => {
        if (!node) {
            return 0
        }

        const leftHeight = traverse(node.left)
        const rightHeight = traverse(node.right)

        if (Math.abs(leftHeight - rightHeight) > 1) {
            balanced = false
        }

        return 1 + Math.max(leftHeight, rightHeight)
    }

    traverse(root)

    return balanced
};

// monta a árvore a partir do array em level order (formato do LeetCode)
const buildTree = (arr) => {
    if (arr.length === 0 || arr[0] === null) return null
    const root = new TreeNode(arr[0])
    const queue = [root]
    let i = 1
    while (queue.length > 0 && i < arr.length) {
        const node = queue.shift()
        if (i < arr.length && arr[i] !== null) {
            node.left = new TreeNode(arr[i])
            queue.push(node.left)
        }
        i++
        if (i < arr.length && arr[i] !== null) {
            node.right = new TreeNode(arr[i])
            queue.push(node.right)
        }
        i++
    }
    return root
}

const tests = [
    // exemplos do enunciado
    { input: [3, 9, 20, null, null, 15, 7], expected: true },
    { input: [1, 2, 2, 3, 3, null, null, 4, 4], expected: false },
    { input: [], expected: true },

    // casos simples
    { input: [1], expected: true },
    { input: [1, 2], expected: true },

    // corrente: uma folha só, mas a raiz tem altura 2 vs 0
    { input: [1, 2, null, 3], expected: false },
    { input: [1, null, 2, null, 3], expected: false },

    // raiz parece ok (as duas subárvores têm a mesma altura), mas os filhos estão desbalanceados
    { input: [1, 2, 2, 3, null, null, 3, 4, null, null, 4], expected: false },

    // balanceada, mas a folha mais rasa (prof. 2) e a mais funda (prof. 4) diferem em 2
    { input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, 11, null, null, null, 12], expected: true },
]

tests.forEach(({ input, expected }) => {
    const result = isBalanced(buildTree(input))
    const status = result === expected ? 'OK  ' : 'FAIL'
    console.log(`${status} ${JSON.stringify(input)} -> ${result} (esperado ${expected})`)
})
