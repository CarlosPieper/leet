class Node {
    constructor(value) {
        return {
            value: value,
            next: null
        }
    }
}

class LinkedList {
    constructor(value) {
        const node = new Node(value)
        this.head = node
        this.tail = this.head
        this.length = 1
    }

    push(value) {
        const node = new Node(value)
        if (!this.head) {
            this.head = node
            this.tail = this.head
        }
        else {
            this.tail.next = node
            this.tail = node
        }
        this.length++
        return this
    }

    pop() {
        if (!this.head) {
            return undefined
        }
        let temp = this.head
        let pre = this.head
        while (temp.next) {
            pre = temp
            temp = temp.next
        }
        this.tail = pre
        this.tail.next = null
        this.length--
        if (this.length == 0) {
            this.head = null
            this.tail = null
        }
        return temp
    }

    unshift(value) {
        const node = new Node(value)
        if (!this.head) {
            this.head = node
            this.tail = node
        } else {
            node.next = this.head
            this.head = node
        }

        this.length++
        return this
    }

    shift() {
        if (!this.head) {
            return undefined
        }

        let temp = this.head
        this.head = this.head.next
        temp.next = null
        this.length--

        if (this.length == 0) {
            this.tail = null
        }

        return temp
    }

    get(index) {
        if (index >= this.length || index < 0) {
            return undefined
        }

        let temp = this.head

        for (let i = 0; i < index; i++) {
            temp = temp.next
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
        if (index > this.length || index < 0) {
            return false
        }
        if (index == 0) {
            return this.unshift(value)
        }
        if (index == this.length) {
            return this.push(value)
        }
        let node = new Node(value)
        let temp = this.get(index - 1)
        node.next = temp.next
        temp.next = node
        this.length++
        return true
    }

    remove(index) {
        if (index >= this.length || index < 0) {
            return undefined
        }

        if (index == this.length - 1) {
            return this.pop()
        }

        if (index == 0) {
            return this.shift()
        }

        let previous = this.get(index - 1)
        let temp = previous.next

        previous.next = temp.next
        temp.next = null

        this.length--
        return temp
    }

    reverse() {
        let temp = this.head
        this.head = this.tail
        this.tail = temp

        let prev = null
        let next = null

        for (let i = 0; i < this.length; i++) {
            next = temp.next
            temp.next = prev
            prev = temp
            temp = next
        }

        return this
    }
}