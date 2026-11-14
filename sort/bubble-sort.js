const bubbleSort = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        for (let j = 0; j < i; j++) {
            if (array[j] > array[j + 1]) {//invertendo aqui, inverte a ordem final do array
                const temp = array[j]
                array[j] = array[j + 1]
                array[j + 1] = temp
            }
        }
    }
    return array
}

let arr = [2, 5, 4, 1, 7, 9, 3, 8, 6]
console.log(arr)
bubbleSort(arr)
console.log(arr)