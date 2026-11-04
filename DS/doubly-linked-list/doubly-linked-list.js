class Node {
    constructor(value) {
        return {
            value: value,
            next: null,
            prev: null
        }
    }
}

class DoublyLinkedList {
    constructor(value) {
        const node = new Node(value)
        this.head = node
        this.tail = this.head
        this.length = 1
    }

    push(value) {
        const node = new Node(value)
        if (this.length === 0) {
            this.head = node
            this.tail = node
        }
        else {
            this.tail.next = node
            node.prev = this.tail
            this.tail = node
        }

        this.length++
        return this
    }

    pop() {
        if (!this.head) {
            return undefined
        }
        const temp = this.tail
        if (this.length === 1) {
            this.head = null
            this.tail = null
        }
        else {
            this.tail = this.tail.prev
            this.tail.next = null
            temp.prev = null
        }

        this.length--
        return temp
    }

    unshift(value) {
        const node = new Node(value)
        if (!this.head) {
            this.head = node
            this.tail = node
        } else {
            node.next = this.head
            this.head.prev = node
            this.head = node
        }

        this.length++
        return this
    }

    shift() {
        if (!this.head) {
            return undefined
        }
        const temp = this.head
        if (this.length === 1) {
            this.head = null
            this.tail = null
        } else {
            this.head = this.head.next
            this.head.prev = null
            temp.next = null
        }
        this.length--
        return temp
    }

    get(index) {
        if (index < 0 || index >= this.length) {
            return undefined
        }

        let temp = this.head

        if (index <= this.length / 2) {
            for (let i = 0; i < index; i++) {
                temp = temp.next
            }
        }
        else {
            temp = this.tail
            for (let i = this.length - 1; i > index; i--) {
                temp = temp.prev
            }
        }

        return temp
    }

    set(index, value) {
        let node = this.get(index)
        if (!node) {
            return false
        }

        node.value = value
        return true
    }

    insert(index, value) {
        if (index < 0 || index > this.length) {
            return false
        }

        if (index === 0) {
            return this.unshift(value)
        }

        if (index === this.length) {
            return this.push(value)
        }

        const after = this.get(index)
        if (!after) {
            return undefined
        }

        const before = after.prev

        const node = new Node(value)

        before.next = node
        node.prev = before
        node.next = after
        after.prev = node

        this.length++;

        return node
    }

    remove(index) {
        if (index < 0 || index >= this.length) {
            return undefined
        }

        if (index === 0) {
            return this.shift()
        }

        if (index === this.length - 1) {
            return this.pop()
        }

        let node = this.get(index)
        node.prev.next = node.next
        node.next.prev = node.prev
        node.next = null
        node.prev = null

        this.length--
        return node
    }

}