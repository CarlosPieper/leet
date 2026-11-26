function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function (head) {
    if (!head || !head.next) {
        return head
    }
    let prev = null
    let current = head
    while (current) {
        let next = current.next
        current.next = prev
        prev = current
        current = next
    }
    return prev
};

// [1,2,3,4,5]
let list1 =
    new ListNode(1,
        new ListNode(2,
            new ListNode(3,
                new ListNode(4,
                    new ListNode(5)
                )
            )
        )
    )

// [1,2]
let list2 =
    new ListNode(1,
        new ListNode(2)
    )

// []
let list3 = null

const printList = (head) => {
    let result = []
    let temp = head;
    while (temp) {
        result.push(temp.val);
        temp = temp.next;
    }
    console.log(result)
}

printList(reverseList(list1)) // [5,4,3,2,1]
printList(reverseList(list2)) // [2,1]
printList(reverseList(list3)) // []
