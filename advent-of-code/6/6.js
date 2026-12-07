const fs = require('fs')
const path = require('path')

const input = fs
    .readFileSync(path.join(__dirname, 'input.txt'), 'utf8')
    .trim()
    .split('\n')

const map = new Map()

const measureDistances = (corner) => {
    let distances = new Map([[corner, 0]])
    let queue = [corner]
    while (queue.length) {
        let current = queue.shift()
        let neighbours = map.get(current)
        for (const neighbour of neighbours) {
            if (distances.get(neighbour) === undefined) {
                distances.set(neighbour, distances.get(current) + 1)
                queue.push(neighbour)
            }
        }
    }
    return distances
}


for (let item of input) {
    let parts = item.split('-')
    let current = parts[0]
    let arr = new Set(parts[1].split(','))
    let currentInMap = map.get(current)
    if (currentInMap !== undefined) {
        currentInMap.forEach(element => {
            arr.add(element)
        });
    }
    map.set(current, arr)

    for (let conn of arr) {
        let connInMap = map.get(conn) || new Set()
        connInMap.add(current)
        map.set(conn, connInMap)
    }
}

let corners = []

map.keys().forEach(item => {
    if (map.get(item).size === 2) {
        corners.push(item)
    }
})

let allDistances = []
for (const corner of corners) {
    allDistances.push(measureDistances(corner))
}

const possibleMiddleElements = []
map.keys().forEach(x => { possibleMiddleElements.push(x) })

for (let i = 0; i < possibleMiddleElements.length; i++) {
    let distanceFromCorners = new Set()
    for (let distances of allDistances) {
        let distance = distances.get(possibleMiddleElements[i])
        distanceFromCorners.add(distance)
    }
    if (distanceFromCorners.size == 1) {
        console.log(possibleMiddleElements[i])
    }
}
//part 2
const desired = new Map([
    ['1', [47, 30]],
    ['2', [29, 59]],
    ['3', [56, 35]],
])

let secondCornerIndex = 1
let distance = allDistances[0].get(corners[secondCornerIndex])
for (let i = 2; i < corners.length; i++) {
    let thisDistance = allDistances[0].get(corners[i])
    if (thisDistance < distance) {
        secondCornerIndex = i
        distance = thisDistance
    }
}

let coordinates = new Map()
for (let light of map.keys()) {
    let a = allDistances[0].get(light)
    let b = allDistances[secondCornerIndex].get(light)

    let column = (a - b + distance) / 2
    let line = a - column
    coordinates.set(light, [line, column])
}

// a luz que o enunciado pergunta: '7' no exemplo, '2026' no input real
const target = '2026'

// operações com coordenadas [x, y], uma posição de cada vez
const add = (a, b) => [a[0] + b[0], a[1] + b[1]]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
const same = (a, b) => a[0] === b[0] && a[1] === b[1]

// os 8 jeitos de girar/espelhar um quadrado
let operationsMap = new Map([
    ["x,y", ([x, y]) => [x, y]],
    ["-x,y", ([x, y]) => [-x, y]],
    ["x,-y", ([x, y]) => [x, -y]],
    ["-x,-y", ([x, y]) => [-x, -y]],
    ["y,x", ([x, y]) => [y, x]],
    ["-y,x", ([x, y]) => [-y, x]],
    ["y,-x", ([x, y]) => [y, -x]],
    ["-y,-x", ([x, y]) => [-y, -x]]
])

for (let [name, operation] of operationsMap) {
    // quanto falta andar pra luz 1, depois de girar, cair no lugar certo
    let offset = sub(desired.get('1'), operation(coordinates.get('1')))

    // com esse giro e esse deslocamento, as luzes 2 e 3 também caem no lugar?
    if (same(add(operation(coordinates.get('2')), offset), desired.get('2')) &&
        same(add(operation(coordinates.get('3')), offset), desired.get('3'))) {
        console.log(add(operation(coordinates.get(target)), offset))
        break
    }
}
