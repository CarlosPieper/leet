/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
    let pendingOpeners = [];

    const openers = new Map([
        [')', '('],
        [']', '['],
        ['}', '{']
    ])

    for (let i = 0; i < s.length; i++) {
        const p = s[i];
        if (p == "(" || p == "[" || p == "{") {
            pendingOpeners.push(s[i]);
            continue;
        }

        const opener = openers.get(s[i])

        if (pendingOpeners[pendingOpeners.length - 1] != opener) {
            return false
        }

        pendingOpeners.pop();
    }
    if (pendingOpeners.length == 0) {
        return true
    }
    return false;
};


let s = "()[]{}"
console.log(isValid(s))