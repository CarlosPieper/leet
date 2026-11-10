/*
minha primeira solução, é ok mas é meio noob, vamos para a solução correta
pra ser sincero: tive que tomar um cagaço do chatgpt depois dele ver a primeira 
solução para depois pensar na solução correta
var plusOne = function (digits) {
    let increment = true
    for (let i = digits.length; i > 0 && increment; i--) {
        if (digits[i - 1] < 9) {
            digits[i - 1]++
            increment = false
            break;
        }
        else {
            digits[i - 1] = 0
        }
    }

    if (increment) {
        digits.unshift(1)
    }

    return digits
};
*/

/**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function (digits) {
    let carry = 1
    for (let i = digits.length; i > 0 && carry; i--) {
        let digit = digits[i - 1]
        digit++
        carry = Math.floor(digit / 10)
        digit %= 10
        digits[i - 1] = digit
    }

    if (carry) {
        digits.unshift(carry)
    }

    return digits
};

let digits = [4, 3, 2, 1]
console.log(plusOne(digits))