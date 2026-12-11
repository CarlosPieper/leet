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
let length = instructions.length
for (let i = 0; i < length; i++) {
    const instruction = instructions[i]
    if (instruction.betweenItems) {
        instructions.push({
            object: instruction.betweenItems[0],
            mirrors: instruction.betweenItems[1],
            mirrorsAcross: instruction.object
        })
        instructions.push({
            object: instruction.betweenItems[1],
            mirrors: instruction.betweenItems[0],
            mirrorsAcross: instruction.object
        })
    } else if (instruction.relativeTo) {
        instructions.push({
            object: instruction.relativeTo,
            relativeTo: instruction.object,
            distance: [instruction.distance[0] * -1, instruction.distance[1] * -1]
        })
    }
}

const part1 = (name) => {

    let current = instructions.find(x => x.object == name)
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
            } else if (current.coordinates) {
                break
            }
        }
        current = stack.pop()
        while (current && current.coordinates) {
            if (stack.length == 0) {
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

    return current
}

let shovel = part1('SHOVEL')
console.log(shovel)

const part2 = (name) => {
    let resolved = new Map([...instructions.filter(x => x.coordinates).map(instruction => [instruction.object, instruction.coordinates])])
    while (!resolved.get(name)) {
        let increased = false
        for (let instruction of instructions) {
            if (instruction.relativeTo) {
                let resolver = resolved.get(instruction.relativeTo)
                if (!resolver) {
                    continue
                }
                instruction.coordinates = [
                    resolver[0] + instruction.distance[0],
                    resolver[1] + instruction.distance[1]
                ]
                instruction.relativeTo = null
                instruction.distance = null
                increased = true
                resolved.set(instruction.object, instruction.coordinates)
            } else if (instruction.betweenItems) {
                if (!instruction.leftCoordinates) {
                    let resolver = resolved.get(instruction.betweenItems[0])
                    if (resolver) {
                        instruction.leftCoordinates = resolver
                        instruction.betweenItems[0] = null
                        increased = true
                    }
                }
                if (instruction.leftCoordinates) {
                    let resolver = resolved.get(instruction.betweenItems[1])
                    if (resolver) {
                        instruction.coordinates = [
                            (resolver[0] + instruction.leftCoordinates[0]) / 2,
                            (resolver[1] + instruction.leftCoordinates[1]) / 2
                        ]
                        instruction.leftCoordinates = null
                        instruction.betweenItems = null
                        resolved.set(instruction.object, instruction.coordinates)
                        increased = true
                    }
                }
            } else if (instruction.mirrors || instruction.mirrorsAcross) {
                if (instruction.mirrors) {
                    let mirrored = resolved.get(instruction.mirrors)
                    if (mirrored) {
                        instruction.mirroredCoordinates = mirrored
                        instruction.mirrors = null
                        increased = true
                    }
                }
                if (instruction.mirroredCoordinates) {
                    let mirroredAcross = resolved.get(instruction.mirrorsAcross)
                    if (mirroredAcross) {
                        instruction.coordinates = [
                            mirroredAcross[0] + mirroredAcross[0] - instruction.mirroredCoordinates[0],
                            mirroredAcross[1] + mirroredAcross[1] - instruction.mirroredCoordinates[1]
                        ]
                        instruction.mirrorsAcross = null
                        instruction.mirroredCoordinates = null
                        resolved.set(instruction.object, instruction.coordinates)
                        increased = true
                    }
                }
            }
        }
        if (!increased) {
            break
        }
    }

    return resolved.get(name)
}

let x = part2("X")
console.log(x)
console.log(instructions.find(x => x.object == "X"))