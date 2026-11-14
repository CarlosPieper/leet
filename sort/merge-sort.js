function merge(array1, array2) {
    let combined = []
    let i = 0;
    let j = 0;
    while (i < array1.length && j < array2.length) {
        if (array1[i] < array2[j]) {
            combined.push(array1[i])
            i++
        } else {
            combined.push(array2[j])
            j++
        }
    }
    while (i < array1.length) {
        combined.push(array1[i])
        i++
    }
    while (j < array2.length) {
        combined.push(array2[j])
        j++
    }
    return combined
}

function mergeSort(array) {
    if (array.length < 2) {
        return array
    }
    let midIndex = Math.floor(array.length / 2)
    let left = mergeSort(array.slice(0, midIndex))
    let right = mergeSort(array.slice(midIndex))
    return merge(left, right)
}

console.log(merge([1, 3, 5, 7], [2, 4, 6, 8]))

console.log(mergeSort([1, 7, 8, 3, 5, 4, 2, 6]))