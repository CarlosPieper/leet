/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
    let pendingOpeners = []

    const openers = new Map([
        [')', '('],
        [']', '['],
        ['}', '{']
    ])

    for (let i = 0; i < s.length; i++) {
        let char = s[i]
        let opener = openers.get(char)
        if (opener === undefined) {
            pendingOpeners.push(char)
            continue
        }
        const last = pendingOpeners.pop()
        if (opener !== last) {
            return false
        }
    }
    return pendingOpeners.length === 0
}


let s = "()[]{}"
console.log(isValid(s))