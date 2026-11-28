/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function (board) {
    const columns = new Map()
    const rows = new Map()
    const subBoxes = new Map()

    for (let row = 0; row < 9; row++) {
        for (let column = 0; column < 9; column++) {
            let value = board[row][column]
            if (value == ".") {
                continue
            }

            let subBox = `${Math.floor(row / 3)},${Math.floor(column / 3)}`

            let rowOnMap = rows.get(row) || []
            let columnOnMap = columns.get(column) || []
            let subBoxOnMap = subBoxes.get(subBox) || []
            if (
                rowOnMap.includes(value) ||
                columnOnMap.includes(value) ||
                subBoxOnMap.includes(value)
            ) {
                return false
            }

            rowOnMap.push(value)
            rows.set(row, rowOnMap)
            columnOnMap.push(value)
            columns.set(column, columnOnMap)
            subBoxOnMap.push(value)
            subBoxes.set(subBox, subBoxOnMap)
        }
    }

    return true
};

console.log(isValidSudoku([
    ["5", "3", ".", ".", "7", ".", ".", ".", "."],
    ["6", ".", ".", "1", "9", "5", ".", ".", "."],
    [".", "9", "8", ".", ".", ".", ".", "6", "."],
    ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
    ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
    [".", "6", ".", ".", ".", ".", "2", "8", "."],
    [".", ".", ".", "4", "1", "9", ".", ".", "5"],
    [".", ".", ".", ".", "8", ".", ".", "7", "9"]]
))

console.log(isValidSudoku([
    ["8", "3", ".", ".", "7", ".", ".", ".", "."],
    ["6", ".", ".", "1", "9", "5", ".", ".", "."],
    [".", "9", "8", ".", ".", ".", ".", "6", "."],
    ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
    ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
    ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
    [".", "6", ".", ".", ".", ".", "2", "8", "."],
    [".", ".", ".", "4", "1", "9", ".", ".", "5"],
    [".", ".", ".", ".", "8", ".", ".", "7", "9"]]
))

console.log(isValidSudoku([
    [".", "4", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", "4", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", "1", ".", ".", "7", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", "3", ".", ".", ".", "6", "."],
    [".", ".", ".", ".", ".", "6", ".", "9", "."],
    [".", ".", ".", ".", "1", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", "2", ".", "."],
    [".", ".", ".", "8", ".", ".", ".", ".", "."]]
))