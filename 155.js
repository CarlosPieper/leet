
var MinStack = function () {
    this.stack = []
};

/** 
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (value) {
    const min = this.stack.length ? Math.min(value, this.getMin()) : value
    this.stack.push({ value, min })
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
    return this.stack.pop()
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
    if (!this.stack.length) {
        return undefined
    }
    return this.stack[this.stack.length - 1].value
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
    return this.stack[this.stack.length - 1]?.min
};

var obj = new MinStack()
obj.push(5)
obj.pop()
var param_3 = obj.top()
var param_4 = obj.getMin()

// exemplo do enunciado
let stack1 = new MinStack()
stack1.push(-2)
stack1.push(0)
stack1.push(-3)
console.log(stack1.getMin()) // -3
stack1.pop()
console.log(stack1.top()) // 0
console.log(stack1.getMin()) // -2

// mínimo repetido: tirar um 3 não pode "perder" o outro
let stack2 = new MinStack()
stack2.push(5)
console.log(stack2.getMin()) // 5
stack2.push(3)
stack2.push(7)
stack2.push(3)
console.log(stack2.getMin()) // 3
stack2.pop()
console.log(stack2.top()) // 7
console.log(stack2.getMin()) // 3
stack2.pop()
console.log(stack2.top()) // 3
console.log(stack2.getMin()) // 3
stack2.pop()
console.log(stack2.top()) // 5
console.log(stack2.getMin()) // 5

// valores crescentes: o mínimo fica sempre no fundo
let stack3 = new MinStack()
stack3.push(1)
stack3.push(2)
stack3.push(3)
console.log(stack3.getMin()) // 1
stack3.pop()
stack3.pop()
console.log(stack3.top()) // 1
console.log(stack3.getMin()) // 1

// mínimo igual a 0
let stack4 = new MinStack()
stack4.push(0)
stack4.push(1)
console.log(stack4.getMin()) // 0
