function ListNode(val) {
    this.val = val;
    this.next = null;
}

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
    let slow = head
    let fast = head
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
        if (slow === fast) {
            return true
        }
    }

    return false
};

// [3,2,0,-4], pos = 1
let a1 = new ListNode(3)
let a2 = new ListNode(2)
let a3 = new ListNode(0)
let a4 = new ListNode(-4)
a1.next = a2
a2.next = a3
a3.next = a4
a4.next = a2 // ciclo: volta pro nó de índice 1

// [1,2], pos = 0
let b1 = new ListNode(1)
let b2 = new ListNode(2)
b1.next = b2
b2.next = b1 // ciclo: volta pro nó de índice 0

// [1], pos = -1
let c1 = new ListNode(1)

console.log(hasCycle(a1)) // true
console.log(hasCycle(b1)) // true
console.log(hasCycle(c1)) // false
