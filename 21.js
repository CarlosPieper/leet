
function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}

/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */

var mergeTwoLists = function (list1, list2) {
    let head = new ListNode(null);
    current = head
    while (list1 && list2) {
        if (list1.val <= list2.val) {
            current.next = list1
            list1 = list1.next
        }
        else {
            current.next = list2
            list2 = list2.next
        }

        current = current.next
    }
    let list = list1 ? list1 : list2
    while (list) {
        current.next = list
        list = list.next
        current = current.next
    }

    head = head.next

    return head
};


let list1 =
    new ListNode(1,
        new ListNode(2,
            new ListNode(4)
        )
    )

let list2 =
    new ListNode(1,
        new ListNode(3,
            new ListNode(4,
                new ListNode(5,
                    new ListNode(6)
                )
            )
        )
    )

const result = mergeTwoLists(list1, list2)

const printList = (head) => {
    let temp = head;
    while (temp !== null) {
        console.log(temp.val);
        temp = temp.next;
    }
}

printList(result)