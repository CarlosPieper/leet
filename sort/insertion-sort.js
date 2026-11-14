const insertionSort = (array) => {
    for (let i = 1; i < array.length; i++) {
        let temp = array[i]
        let j
        for (j = i - 1; array[j] > temp && j >= 0; j--) {
            array[j + 1] = array[j]
        }
        array[j + 1] = temp
    }
    return array
}

let arr = [4, 2, 6, 5, 1, 3]
console.log(arr)
insertionSort(arr)
console.log(arr)