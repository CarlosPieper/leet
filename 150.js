/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function (tokens) {
    let stack = []

    const ops = new Map([
        ['+', (a, b) => a + b],
        ['-', (a, b) => a - b],
        ['*', (a, b) => a * b],
        ['/', (a, b) => Math.trunc(a / b)],
    ])

    for (let i = 0; i < tokens.length; i++) {
        let calcFunction = ops.get(tokens[i])
        if (calcFunction === undefined) {
            stack.push(Number(tokens[i]))
            continue
        }

        let newer = stack.pop()
        let older = stack.pop()

        stack.push(calcFunction(older, newer))
    }

    return stack.pop()
};

console.log(evalRPN(["2", "1", "+", "3", "*"]))
console.log(evalRPN(["4", "13", "5", "/", "+"]))
console.log(evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]))
