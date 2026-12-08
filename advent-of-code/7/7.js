const fs = require('fs')
const path = require('path')

const input = fs
    .readFileSync(path.join(__dirname, 'input-real.txt'), 'utf8')
    .trim()
    .split('\n')

const getInstructionObject = (instruction) => {
    let instructionParts = instruction.split(' ')
    let obj = {
        object: instructionParts[0],
    }
    if (instructionParts[2] == 'between') {
        obj.betweenItems = [instructionParts[3], instructionParts[5]]
        return obj
    }
    if (instructionParts[2] == 'at') {
        obj.coordinates = instructionParts[3].split(',').map(x => Number(x))
        return obj
    }
    obj.relativeTo = instructionParts[4]
    obj.distance = instructionParts[2].split(',').map(x => Number(x))
    return obj
}

let instructions = input.map(x => getInstructionObject(x))
let current = instructions.find(x => x.object == 'SHOVEL')

let stack = [current]

while (current && stack.length > 0) {
    while (current) {
        if (current.relativeTo) {
            current = instructions.find(x => x.object == current.relativeTo)
            stack.push(current)
        } else if (current.betweenItems) {
            current = current.leftCoordinates ?
                instructions.find(x => x.object == current.betweenItems[1]) :
                instructions.find(x => x.object == current.betweenItems[0])
            stack.push(current)
        } else {
            break
        }
    }
    current = stack.pop()
    while (current && current.coordinates) {
        if(stack.length == 0){
            break
        }
        let resolvedByCurrent = stack[stack.length - 1]
        if (resolvedByCurrent.relativeTo) {
            resolvedByCurrent.coordinates = [
                current.coordinates[0] + resolvedByCurrent.distance[0],
                current.coordinates[1] + resolvedByCurrent.distance[1]
            ]
            resolvedByCurrent.relativeTo = null
            resolvedByCurrent.distance = null
            current = stack.pop()
        } else if (resolvedByCurrent.betweenItems) {
            if (!resolvedByCurrent.leftCoordinates) {
                resolvedByCurrent.leftCoordinates = current.coordinates
                resolvedByCurrent.betweenItems[0] = null
                current = resolvedByCurrent
            } else {
                resolvedByCurrent.coordinates = [
                    (current.coordinates[0] + resolvedByCurrent.leftCoordinates[0]) / 2,
                    (current.coordinates[1] + resolvedByCurrent.leftCoordinates[1]) / 2
                ]
                resolvedByCurrent.leftCoordinates = null
                resolvedByCurrent.betweenItems = null
                current = stack.pop()
            }
        } else {
            break
        }
    }
}

console.log(current)