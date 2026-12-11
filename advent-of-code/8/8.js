const fs = require('fs')
const path = require('path')

const input = fs
    .readFileSync(path.join(__dirname, 'input-real.txt'), 'utf8')
    .trim()
    .split('\n')

let seed = input[0].split(':')[1].trim()
let start = Number(input[1].split(':')[1].trim())
let length = Number(input[2].split(':')[1].trim())
let minPasswordlength = start + length
let password = seed
let i = 1
while (password.length < minPasswordlength) {
    let last = i - 1 + i
    while (last >= i) {
        password += password[last - 1]
        last--
    }
    i++
}

console.log(password)
console.log(password.slice(start - 1, minPasswordlength - 1))

