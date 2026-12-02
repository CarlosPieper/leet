/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
//recursiva autoral
/*
var searchMatrix = function (matrix, target) {
    const itemsPerRow = matrix[0].length

    const binarySearch = (left, right) => {
        if (left > right) {
            return false
        }

        const middle = Math.floor((left + right) / 2)
        const val = matrix[Math.floor(middle / itemsPerRow)][middle % itemsPerRow]
        if (val === target) {
            return true
        }
        if (val > target) {
            return binarySearch(left, middle - 1)
        }
        return binarySearch(middle + 1, right)
    }

    return binarySearch(0, matrix.length * itemsPerRow - 1)
};*/

//iterativa simples pra cacete que eu nao tinha pensado, tive uma pequena dica da IA
var searchMatrix = function (matrix, target) {
    const itemsPerRow = matrix[0].length
    let left = 0, right = matrix.length * itemsPerRow - 1
    while (left <= right) {
        const middle = Math.floor((left + right) / 2)
        const val = matrix[Math.floor(middle / itemsPerRow)][middle % itemsPerRow]
        if (val === target) {
            return true
        }
        if (val > target) {
            right = middle - 1
        } else {
            left = middle + 1
        }
    }
    return false
};

console.log(searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3))
console.log(searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13))