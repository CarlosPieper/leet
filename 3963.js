/**
 * @param {number} m
 * @param {number} n
 * @return {string[]}
 */
var createGrid = function (m, n) {
    let result = [];
    for (let i = 0; i < m; i++) {
        let line = "";
        for (let j = 0; j < n; j++) {
            if(i == 0 || (j + 1) == n){
                line += "."
            }
            else {
                line += "#"
            }
        }
        result[i] = line;
    }

    return result;
};

let m = 3, n = 3
console.log(createGrid(m,n))