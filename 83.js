function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}

/**
 * @param {ListNode} head
 * @return {ListNode}
 */

var deleteDuplicates = function (head) {
    if (!head || !head.next) {
        return head
    }
    let prev = head
    let curr = head.next
    while (curr) {
        let next = curr.next
        if (curr.val == prev.val) {
            prev.next = next
            curr.next = null
        }
        else {
            prev = prev.next
        }
        curr = next
    }

    return head
};

let head = new ListNode(
    1,
    new ListNode(1,
        new ListNode(2,
            new ListNode(3,
                new ListNode(3)
            )
        )
    )
)

const printList = (head) => {
    let temp = head;
    while (temp !== null) {
        console.log(temp.val);
        temp = temp.next;
    }
}

printList(deleteDuplicates(head))
