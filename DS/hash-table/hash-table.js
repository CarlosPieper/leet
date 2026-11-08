class HashTable {
    constructor(size = 7) {
        this.dataMap = new Array(size)
    }

    _hash(key) {
        let hash = 0
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * 23) % this.dataMap.length
        }
        return hash
    }

    set(key, value) {
        let index = this._hash(key)
        if (!this.dataMap[index]) {
            this.dataMap[index] = []
        }
        this.dataMap[index].push([key, value])

        return this
    }

    get(key) {
        let index = this._hash(key)
        if (this.dataMap[index]) {
            for (let i = 0; i < this.dataMap[index].length; i++) {
                if (this.dataMap[index][i][0] === key) {
                    return this.dataMap[index][i][1]
                }
            }
        }

        return undefined
    }

    keys() {
        let result = []
        for (let i = 0; i < this.dataMap.length; i++) {
            if(!this.dataMap[i]){
                continue
            }
            for(let j = 0; j < this.dataMap[i].length; j++){
                result.push(this.dataMap[i][j][0])
            }
        }

        return result
    }
}

let exemple = new HashTable()
exemple.set('washers', 50)
exemple.set('bolts', 100)
exemple.set('lumber', 700)
console.log(exemple)

console.log(exemple.get('washers'))
console.log(exemple.get('other'))

console.log(exemple.keys())