const selectionSort = (array) => {
    let min;
    for (let i = 0; i < array.length; i++) {
        min = i
        for (let j = i + 1; j < array.length; j++) {
            if (array[j] < array[min]) {
                min = j
            }
        }
        if (i !== min) {
            const temp = array[i]
            array[i] = array[min]
            array[min] = temp
        }
    }
    return array
}

let arr = [2, 5, 4, 1, 7, 9, 3, 8, 6]
console.log(arr)
selectionSort(arr)
console.log(arr)