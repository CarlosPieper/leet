function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}

function printList(head) {
    let temp = head;
    let output = "";
    if (temp === null) {
        console.log("empty");
        return;
    }
    while (temp !== null) {
        output += String(temp.val);
        temp = temp.next;
        if (temp !== null) {
            output += " -> ";
        }
    }
    console.log(output);
}

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function (head) {
    if (!head || !head.next) {
        return true
    }

    let slow = head
    let fast = head

    while (fast.next && fast.next.next) {
        fast = fast.next.next
        slow = slow.next
    }

    let current = slow.next
    while (current.next) {
        let toMove = current.next
        current.next = toMove.next
        toMove.next = slow.next
        slow.next = toMove
    }

    slow = slow.next
    let slower = head
    while (slow) {
        if (slow.val !== slower.val) {
            return false
        }
        slow = slow.next
        slower = slower.next
    }

    return true
};

// []
let list0 = null

// [0]
let list1 = new ListNode(0)

// [1,6,6,1]
let list2 =
    new ListNode(1,
        new ListNode(6,
            new ListNode(6,
                new ListNode(1)
            )
        )
    )

// [1,1,6,1]
let list3 =
    new ListNode(1,
        new ListNode(1,
            new ListNode(6,
                new ListNode(1)
            )
        )
    )

// [1,6,1,1]
let list4 =
    new ListNode(1,
        new ListNode(6,
            new ListNode(1,
                new ListNode(1)
            )
        )
    )

// [6,1,1,1]
let list5 =
    new ListNode(6,
        new ListNode(1,
            new ListNode(1,
                new ListNode(1)
            )
        )
    )

// [1,1,1,6]
let list6 =
    new ListNode(1,
        new ListNode(1,
            new ListNode(1,
                new ListNode(6)
            )
        )
    )

// [1,6,1,6]
let list7 =
    new ListNode(1,
        new ListNode(6,
            new ListNode(1,
                new ListNode(6)
            )
        )
    )

// [1,6,6,6,1]
let list8 =
    new ListNode(1,
        new ListNode(6,
            new ListNode(8,
                new ListNode(6,
                    new ListNode(1)
                )
            )
        )
    )

console.log(isPalindrome(list0)) // true
console.log(isPalindrome(list1)) // true
console.log(isPalindrome(list2)) // true
console.log(isPalindrome(list3)) // false
console.log(isPalindrome(list4)) // false
console.log(isPalindrome(list5)) // false
console.log(isPalindrome(list6)) // false
console.log(isPalindrome(list7)) // false
console.log(isPalindrome(list8)) // true
