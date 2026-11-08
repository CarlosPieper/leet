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