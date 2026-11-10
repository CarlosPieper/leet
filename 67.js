/*
outra implementação meio noob, não gosto desses pad
mas boa primeira tentativa
var addBinary = function (a, b) {
    //facilitando a vida do CLT
    if (a.length > b.length) {
        b = b.padStart(a.length, '0')
    } else if (b.length > a.length) {
        a = a.padStart(b.length, '0')
    }
    let result = new Array(a.length)
    //fim da facilitada da vida do CLT

    let carry = 0
    for (let i = a.length; i > 0; i--) {
        let sum = Number(b[i - 1]) + Number(a[i - 1]) + carry
        let current = sum % 2
        carry = Math.floor(sum / 2)
        result[i - 1] = current
    }

    if (carry) {
        result.unshift(carry)
    }

    return result.join('')
};
*/

//ficou pior em termos de tempo, mas gostei da implementação
//tem umas otimizaçõaes que da pra fazer, tipo iterar primeiro os 2
//depois só o maior, mas é muita escovação de bit por agora
/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function (a, b) {
    let result = new Array(Math.max(a.length, b.length))
    let carry = 0
    for (let i = 0; i < result.length; i++) {
        let aIndex = a.length - 1 - i
        let bIndex = b.length - 1 - i
        let sum = carry
        if (aIndex >= 0) {
            sum += Number(a[aIndex])
        }
        if (bIndex >= 0) {
            sum += Number(b[bIndex])
        }
        let current = sum % 2
        carry = Math.floor(sum / 2)
        result[result.length - 1 - i] = current
    }

    if (carry) {
        result.unshift(carry)
    }

    return result.join('')
}

let a = "1011", b = "1011"
console.log(addBinary(a, b))