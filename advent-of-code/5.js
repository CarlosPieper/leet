let input = "[*9] [7] [0->2] [*6] [9] [oct] [bksp] [1->9] [/3]"

const part1 = () => {
    let operationsMap = new Map([
        ["concat", (current, value) => parseInt((current.toString() || 0) + value.toString())],
        ["bksp", current => parseInt(current.toString().substring(0, current.toString().length - 1))],
        ["oct", current => parseInt(current).toString(8)]
    ])

    let options = input.replaceAll("[", "").replaceAll("]", "").split(" ")

    for (let option of options) {
        if (option.includes("->")) {
            const constants = option.replaceAll("->", "").split('')
            operationsMap.set(option, current => parseInt(current.toString().replaceAll(constants[0], constants[1])))
        }
        else if (option.includes("*")) {
            const constant = option.replaceAll("*", "")
            operationsMap.set(option, current => parseInt(current * constant))
        }
        else if (option.includes("/")) {
            const constant = option.replaceAll("/", "")
            operationsMap.set(option, current => parseInt(current / constant))
        }
    }

    let operate = (...options) => {
        let result = 0
        for (const option of options) {
            let operationSearch = option.length == 1 ? "concat" : option
            let operation = operationsMap.get(operationSearch)
            if (operation) {
                result = parseInt(operation(result, option))
            }

        }
        return isNaN(result) ? 0 : result
    }

    let sum = 0

    let values = new Set()

    for (let starter of options) {
        for (let option1 of options) {
            for (let option2 of options) {
                let value = operate(starter, option1, option2)
                values.add(value)
            }
            let value = operate(starter, option1)
            values.add(value)
        }
    }

    const sortedValues = [...values].map(Number).sort((a, b) => a - b)

    sortedValues.forEach(value => {
        console.log(value)
        sum += value
    });

    return sum
}

//console.log(part1())

const part2 = () => {
    let operationsMap = new Map([
        ["concat", (current, value) => {
            let result = parseInt((current.toString() || 0) + value.toString())
            return result > 9999 ? current : result
        }],
        ["bksp", current => parseInt(current.toString().substring(0, current.toString().length - 1))],
        ["oct", current => {
            let result = parseInt(current).toString(8)
            return result > 9999 ? current : result
        }]
    ])

    let options = input.replaceAll("[", "").replaceAll("]", "").split(" ")

    for (let option of options) {
        if (option.includes("->")) {
            const constants = option.replaceAll("->", "").split('')
            operationsMap.set(option, current => parseInt(current.toString().replaceAll(constants[0], constants[1])))
        }
        else if (option.includes("*")) {
            const constant = option.replaceAll("*", "")
            operationsMap.set(option, current => {
                let result = parseInt(current * constant)
                return result > 9999 ? current : result
            })
        }
        else if (option.includes("/")) {
            const constant = option.replaceAll("/", "")
            operationsMap.set(option, current => parseInt(current / constant))
        }
    }

    let operate = (...options) => {
        let result = 0
        for (const option of options) {
            let operationSearch = option.length == 1 ? "concat" : option
            let operation = operationsMap.get(operationSearch)
            if (operation) {
                result = parseInt(operation(result, option))
            }

        }
        return isNaN(result) ? 0 : result
    }

    // aplica um único botão partindo do valor atual da tela
    let press = (current, option) => {
        let operationSearch = option.length == 1 ? "concat" : option
        let operation = operationsMap.get(operationSearch)
        if (!operation) return current
        let result = parseInt(operation(current, option))
        return isNaN(result) ? 0 : result
    }

    let sum = 0

    let values = new Set([
        0
    ])

    let pending = [0]

    while (pending && pending.length) {
        let current = pending.pop()
        for (const option of options) {
            const newValue = press(current, option)
            if (!values.has(newValue)) {
                values.add(newValue)
                pending.push(newValue)
            }
        }
    }

    const sortedValues = [...values].map(Number).sort((a, b) => a - b)

    sortedValues.forEach(value => {
        console.log(value)
        sum += value
    });

    return sum
}

console.log(part2())