/**
 * Encodes a list of strings to a single string.
 *
 * @param {string[]} strs
 * @return {string}
 */
var encode = function (strs) {
    let result = []
    for (let i = 0; i < strs.length; i++) {
        result.push(`${strs[i].length}`)
        result.push(i < strs.length - 1 ? ',' : '#')
    }

    for (let i = 0; i < strs.length; i++) {
        result.push(strs[i])
    }

    return result.join('')
};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} str
 * @return {string[]}
 */
var decode = function (str) {
    if (!str || !str.length) {
        return []
    }
    let result = []
    let lengths = str.split("#")[0]
    let startsAt = lengths.length + 1
    for (let length of lengths.split(',')) {
        let endsAt = startsAt + Number(length)
        result.push(str.slice(startsAt, endsAt))
        startsAt = endsAt
    }

    return result
};

// Your functions will be called as: decode(encode(strs));

// exemplos do enunciado
let strs1 = ["Hello", "World"]
let strs2 = [""]

// casos extras: strings com caracteres que costumam ser usados como separador
let strs3 = ["", "", ""]
let strs4 = ["a#b", "#", "##"]
let strs5 = ["4#abcd", "12", "3#"]
let strs6 = ["a,b", " ", "x\ny"]

// caso extra: strings com 10 ou mais caracteres (tamanho com mais de 1 dígito)
let strs7 = ["Hello World!", "abcdefghij"]

// caso extra: array vazio
let strs8 = []

// testes só do encode, no formato "tamanhos separados por vírgula#" + as strings concatenadas.
// JSON.stringify deixa visíveis as strings vazias, espaços e o \n
console.log(JSON.stringify(encode(strs1))) // "5,5#HelloWorld"
console.log(JSON.stringify(encode(strs2))) // "0#"
console.log(JSON.stringify(encode(strs3))) // "0,0,0#"
console.log(JSON.stringify(encode(strs4))) // "3,1,2#a#b###"
console.log(JSON.stringify(encode(strs5))) // "6,2,2#4#abcd123#"
console.log(JSON.stringify(encode(strs6))) // "3,1,3#a,b x\ny"
console.log(JSON.stringify(encode(strs7))) // "12,10#Hello World!abcdefghij"
console.log(JSON.stringify(encode(strs8))) // ""

// testes completos: decode(encode(strs)) tem que devolver o array original
console.log(decode(encode(strs1))) // ["Hello","World"]
console.log(decode(encode(strs2))) // [""]
console.log(decode(encode(strs3))) // ["","",""]
console.log(decode(encode(strs4))) // ["a#b","#","##"]
console.log(decode(encode(strs5))) // ["4#abcd","12","3#"]
console.log(decode(encode(strs6))) // ["a,b"," ","x\ny"]
console.log(decode(encode(strs7))) // ["Hello World!","abcdefghij"]
console.log(decode(encode(strs8))) // []
