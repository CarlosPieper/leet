class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor(value) {
        const newNode = new Node(value);
        this.head = newNode;
        this.tail = newNode;
        this.length = 1;
    }

    printList() {
        let temp = this.head;
        while (temp !== null) {
            console.log(temp.value);
            temp = temp.next;
        }
    }

    getHead() {
        if (this.head === null) {
            console.log("Head: null");
        } else {
            console.log("Head: " + this.head.value);
        }
    }

    getTail() {
        if (this.tail === null) {
            console.log("Tail: null");
        } else {
            console.log("Tail: " + this.tail.value);
        }
    }

    getLength() {
        console.log("Length: " + this.length);
    }

    makeEmpty() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    push(value) {
        const newNode = new Node(value);
        if (this.length === 0) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this.length++;
        return this;
    }

    reverse() {
        let temp = null;
        let current = this.head
        while (current) {
            current.prev = current.next
            current.next = temp

            temp = current
            current = current.prev
        }

        temp = this.head
        this.head = this.tail
        this.tail = temp
    }

    //tentativa de fazer diferente, só funciona se for ímpar, teria que botar um indice dummy no meio
    reverseDeMerda() {
        let half = this.length / 2

        let first = this.head
        let last = this.tail

        this.head = last
        this.tail = first

        for (let i = 0; i < half; i++) {
            let beforeLast = last.prev
            let afterFirst = first.next
            let beforeFirst = first.prev
            let afterLast = last.next

            last.prev = first.prev
            first.next = last.next
            first.prev = beforeLast
            last.next = afterFirst
            afterFirst.prev = last
            beforeLast.next = first

            if (beforeFirst !== null) {
                beforeFirst.next = last
            }

            if (afterLast !== null) {
                afterLast.prev = first
            }

            last = beforeLast
            first = afterFirst
        }
    }

}



let myDoublyLinkedList = new DoublyLinkedList(1);
myDoublyLinkedList.push(2);
myDoublyLinkedList.push(3);
myDoublyLinkedList.push(4);
myDoublyLinkedList.push(5);

console.log("Original list:");
myDoublyLinkedList.printList();

myDoublyLinkedList.reverse();
console.log("\nList after reversing:");
myDoublyLinkedList.printList();

myDoublyLinkedList.reverseDeMerda();
console.log("\nList after reversing badly:");
myDoublyLinkedList.printList();

// Create a new list with an even number of elements
let myDoublyLinkedList2 = new DoublyLinkedList(1);
myDoublyLinkedList2.push(2);
myDoublyLinkedList2.push(3);
myDoublyLinkedList2.push(4);
myDoublyLinkedList2.push(5);
myDoublyLinkedList2.push(6);

console.log("\nOriginal list 2:");
myDoublyLinkedList2.printList();

myDoublyLinkedList2.reverse();
console.log("\nList 2 after reversing:");
myDoublyLinkedList2.printList();

//nem adianta tentar usar o reverseDeMerda aqui, fica em loop infinito já que o afterfirst é o last, e o beforeLast é o first, fica recursivo