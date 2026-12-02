let input = 'gogggvgoygogooooygggvyvrovogrovgyooyyrgggovogvogroryvorrgorrovvogvgogvroygoygvvovvgvroygoyrgvovvgoovyyrrroyvovvogrgvoorgggoovoyvvoogggrvroogyryygyyrogroorgogrgvyrvooyvvoggvgoygroogrovrgygggoygovgvvyrvvvovovorgggooorgvvgrrgyvgyoyogvgoyyovgoyrvvogvyvovoovoogrvggoggoooyoorgorrgrrvyrvyyggorggoogyrgyoovrgrgogorgyoovvrrovooorrovvorrryrvvorryrvgggvogrorrvoroggovvggoovovgoygvgrvgooorvvooooyyoogvroyrgorggrggogyygogggggyrogygrvgrooovoooorvoyrovvgygororvvvvrovroygyogryoogyyogogvygyororrgvgrggorgggvvvogrygrroyvoorovrovvgorgvygrvvovoyvovggyovoygggovrooygggovggogvrgvgrooogooooyoovrrgggggoogvyorvorvgggggyroryogrrgryoyvrgvgorgogoogovyvvyggvgrgroyrvgggogovvvovgrvvgooogggyvrggyrovvggrvvgggrrrvgvgoorvgogvryrvorvrvgoyoogoovgvgyygggyvgvyggoogrvoogovoyryvvvvgvrogovyovorrorgggyvvvvvgyvgvrgyvggvyggrogogrogoyrogoogoyoyovygoggvrgogovoggyyrgogggrggvoorvyooogyorooggrvyyogryggogrovvgvyvgyooovggrgyrrgovvgyroovyovggvyygggrgvrrggvvyggvvoovvvrovyvvgvovogrgvgvogoyrvovvogovgyvroorvgyovoyvgoooorgogrooyg'

let steps = new Map([
    [null, 0],
    ['r', 0],
    ['o', 1],
    ['y', 2],
    ['g', 3],
    ['b', 4],
    ['v', 5]
])

const totalDistance = () => {
    let prev = 0
    let total = 0
    for (let i = 0; i < input.length; i++) {
        let current = steps.get(input[i])
        if (current > prev) {
            total += (current - prev)
        } else {
            total += (6 - (prev - current))
        }
        prev = current
    }

    return total
}

const mostOptimizedDistance = () => {
    let countMap = new Map([
        ['r', 0],
        ['o', 0],
        ['y', 0],
        ['g', 0],
        ['b', 0],
        ['v', 0]
    ])

    for (let i = 0; i < input.length; i++) {
        countMap.set(input[i], countMap.get(input[i]) + 1)
    }

    let total = 0
    let prev = null
    for (let key of countMap.keys()) {
        let value = countMap.get(key)
        if (value === 0) {
            continue
        }
        total -= steps.get(key) - steps.get(prev)
        total += (6 * value)
        prev = key
    }
    return total
}

console.log(totalDistance())
console.log(mostOptimizedDistance())