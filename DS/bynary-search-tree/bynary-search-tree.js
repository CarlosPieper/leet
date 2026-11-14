class Node {
    constructor(value) {
        this.value = value
        this.left = null
        this.right = null
    }
}

class BST {
    constructor() {
        this.root = null
    }

    insert(value) {
        const newNode = new Node(value)

        if (this.root == null) {
            this.root = newNode
            return this
        }

        let node = this.root
        while (true) {
            if (value == node.value) {
                return undefined
            }

            if (value < node.value) {
                if (!node.left) {
                    node.left = newNode
                    return this
                }
                node = node.left
            } else {
                if (!node.right) {
                    node.right = newNode
                    return this
                }

                node = node.right
            }
        }
    }

    contains(value) {
        let temp = this.root
        while (temp) {
            if (value < temp.value) {
                temp = temp.left
            }
            else if (value > temp.value) {
                temp = temp.right
            } else {
                return true
            }
        }

        return false
    }

    BFS() {
        let currentNode = this.root
        let queue = []
        let results = []
        queue.push(currentNode)
        while (queue.length) {
            currentNode = queue.shift()
            results.push(currentNode.value)
            if (currentNode.left) {
                queue.push(currentNode.left)
            }
            if (currentNode.right) {
                queue.push(currentNode.right)
            }
        }

        return results
    }

    preOrder() {
        let results = []

        function traverse(currentNode) {
            if (!currentNode) {
                return
            }
            results.push(currentNode.value)
            traverse(currentNode.left)
            traverse(currentNode.right)
        }

        traverse(this.root)

        return results
    }

    inOrder() {
        let results = []

        function traverse(currentNode) {
            if (!currentNode) {
                return
            }
            traverse(currentNode.left)
            results.push(currentNode.value)
            traverse(currentNode.right)
        }

        traverse(this.root)

        return results
    }

    postOrder() {
        let results = []

        function traverse(currentNode) {
            if (!currentNode) {
                return
            }
            traverse(currentNode.left)
            traverse(currentNode.right)
            results.push(currentNode.value)
        }

        traverse(this.root)

        return results
    }
}

let teste = new BST()

teste.insert(47)
teste.insert(21)
teste.insert(76)
teste.insert(18)
teste.insert(27)
teste.insert(52)
teste.insert(82)

console.log(teste)

console.log(teste.contains(27))
console.log(teste.contains(31))

console.log(teste.BFS())
console.log(teste.preOrder())
console.log(teste.inOrder())
console.log(teste.postOrder())