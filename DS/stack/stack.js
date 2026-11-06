class Node {
    constructor(value) {
        return {
            value: value,
            next: null
        }
    }
}

class Stack {
    constructor(value) {
        const node = new Node(value)
        this.top = node
        this.length = 1
    }

    push(value) {
        const node = new Node(value)
        if (!this.top) {
            this.top = node
        }
        else {
            node.next = this.top
            this.top = node
        }
        this.length++
        return this
    }

    pop() {
        if (!this.top) {
            return undefined
        }

        let node = this.top
        this.top = this.top.next
        node.next = null
        this.length--
        return node
    }
}

let stack = new Stack(1)
stack.push(5)
console.log(stack.pop())

console.log(stack)