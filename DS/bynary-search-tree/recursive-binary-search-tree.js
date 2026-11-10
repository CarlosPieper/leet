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

    #insert(value, currentNode = this.root) {
        if (currentNode === null) {
            return new Node(value)
        }

        if (value < currentNode.value) {
            currentNode.left = this.#insert(value, currentNode.left)
        } else {
            currentNode.right = this.#insert(value, currentNode.right)
        }

        return currentNode

    }

    insert(value) {
        if (this.root === null) {
            this.root = new Node(value)
            return
        }

        this.#insert(value)
    }

    contains(value, currentNode = this.root) {
        if (currentNode === null) {
            return false
        }

        if (value === currentNode.value) {
            return true
        }

        if (value < currentNode.value) {
            return this.contains(value, currentNode.left)
        } else {
            return this.contains(value, currentNode.right)
        }
    }

    #delete(value, currentNode) {
        if (currentNode === null) {
            return null
        }

        if (value < currentNode.value) {
            currentNode.left = this.#delete(value, currentNode.left)
        } else if (value > currentNode.value) {
            currentNode.right = this.#delete(value, currentNode.right)
        } else {
            if (currentNode.left === null && currentNode.right === null) {
                return null
            } else if (currentNode.left === null) {
                currentNode = currentNode.right
            } else if (currentNode.right === null) {
                currentNode = currentNode.left
            } else {
                let subTreeMin = this.minValue(currentNode.right)
                currentNode.value = subTreeMin
                currentNode.right = this.#delete(subTreeMin, currentNode.right)
            }
        }

        return currentNode
    }

    delete(value) {
        this.root = this.#delete(value, this.root)
    }

    minValue(currentNode) {
        while (currentNode.left != null) {
            currentNode = currentNode.left
        }

        return currentNode.value
    }
}

let teste = new BST()

teste.insert(47)
teste.insert(21)
teste.insert(76)
teste.insert(18)
teste.insert(52)
teste.insert(82)
teste.insert(27)

console.log(teste)

console.log(teste.contains(27))
console.log(teste.contains(31))

teste.delete(21)

console.log(teste)