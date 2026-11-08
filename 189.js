/**
 * @param {number[]} arr
 * @param {number} k
 */
const rotate = (arr, k) => {
    k = k % arr.length
    //o leetcode deixa explicito que k é sempre >= 0, mas quis deixar de exemplo aqui então foda-se
    if (k < 0) {
        k = arr.length + k
    }
    reverse(arr, 0, arr.length - 1)
    reverse(arr, 0, k - 1)
    reverse(arr, k, arr.length - 1)
}

/**
 * @param {number[]} arr
 * @param {number} start
 * @param {number} end
 */
const reverse = (arr, start, end) => {
    while (start < end) {
        let temp = arr[start]
        arr[start] = arr[end]
        arr[end] = temp
        start++
        end--
    }
}

let arr = [1, 2, 3, 4, 5], k = 2
rotate(arr, k)
console.log(arr)

let arr2 = [1, 2, 3, 4, 5], k2 = -3
rotate(arr2, k2)
console.log(arr2)