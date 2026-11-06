class Node {
    constructor(value) {
        return {
            value: value,
            next: null
        }
    }
}

class Queue {
    constructor(value) {
        const node = new Node(value)
        this.first = node
        this.last = node
        this.length = 1
    }

    enqueue(value) {
        const node = new Node(value)
        if (!this.first) {
            this.first = node
            this.last = node
        }
        else {
            this.last.next = node
            this.last = node
        }
        this.length++
        return this
    }

    dequeue() {
        if (!this.first) {
            return undefined
        }

        let node = this.first
        if (this.length == 1) {
            this.first = null
            this.last = null
        } else {
            this.first = this.first.next
            node.next = null
        }
        this.length--
        return node
    }
}

let queue = new Queue(1)
queue.enqueue(5)
console.log(queue.dequeue())

console.log(queue)