
var TimeMap = function () {
    this.map = new Map()
};

/** 
 * @param {string} key 
 * @param {string} value 
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function (key, value, timestamp) {
    if (!this.map.has(key)) {
        this.map.set(key, [])
    }
    this.map.get(key).push([timestamp, value])
};

/** 
 * @param {string} key 
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function (key, timestamp) {
    const values = this.map.get(key)
    if (!values) {
        return ""
    }

    let left = 0
    let right = values.length - 1
    let result = ""

    while (left <= right) {
        const middle = Math.floor((left + right) / 2)
        if (values[middle][0] <= timestamp) {
            result = values[middle][1]
            left = middle + 1
        } else {
            right = middle - 1
        }
    }

    return result
};

/** 
 * Your TimeMap object will be instantiated and called as such:
 * var obj = new TimeMap()
 * obj.set(key,value,timestamp)
 * var param_2 = obj.get(key,timestamp)
 */
// ---------- testes ----------
const check = (name, actual, expected) =>
    console.log(actual === expected ? 'ok  ' : 'FAIL', name, actual === expected ? '' : `-> esperado ${JSON.stringify(expected)}, veio ${JSON.stringify(actual)}`)

/*
const tm = new TimeMap()
// Exemplo 1 do enunciado
{
    const tm = new TimeMap()
    tm.set("foo", "bar", 1)
    check('ex1: get no timestamp exato', tm.get("foo", 1), "bar")
    check('ex1: get entre timestamps', tm.get("foo", 3), "bar")
    tm.set("foo", "bar2", 4)
    check('ex1: get no novo timestamp', tm.get("foo", 4), "bar2")
    check('ex1: get depois do último', tm.get("foo", 5), "bar2")
}

// Chave que nunca foi setada
{
    const tm = new TimeMap()
    check('chave inexistente (map vazio)', tm.get("foo", 1), "")
    tm.set("foo", "bar", 1)
    check('chave inexistente (outra chave setada)', tm.get("baz", 1), "")
}

// Timestamp anterior ao primeiro set
{
    const tm = new TimeMap()
    tm.set("foo", "bar", 5)
    check('timestamp antes do primeiro set', tm.get("foo", 4), "")
    check('timestamp bem antes do primeiro set', tm.get("foo", 1), "")
    check('timestamp igual ao primeiro set', tm.get("foo", 5), "bar")
}
*/

// Várias chaves não se misturam
{
    const tm = new TimeMap()
    tm.set("a", "a1", 1)
    tm.set("b", "b2", 2)
    tm.set("a", "a3", 3)
    tm.set("b", "b4", 4)
    check('chaves independentes: a@2', tm.get("a", 2), "a1")
    check('chaves independentes: b@3', tm.get("b", 3), "b2")
    check('chaves independentes: a@4', tm.get("a", 4), "a3")
    check('chaves independentes: b@1', tm.get("b", 1), "")
}
/*
// Muitos valores na mesma chave: cada intervalo entre timestamps
{
    const tm = new TimeMap()
    const ts = [2, 5, 9, 14, 20, 27, 35]
    ts.forEach((t, i) => tm.set("k", "v" + i, t))
    check('vários: antes de todos', tm.get("k", 1), "")
    check('vários: exato no primeiro', tm.get("k", 2), "v0")
    check('vários: entre o 1º e o 2º', tm.get("k", 4), "v0")
    check('vários: exato no meio', tm.get("k", 14), "v3")
    check('vários: logo antes de um timestamp', tm.get("k", 19), "v3")
    check('vários: exato no último', tm.get("k", 35), "v6")
    check('vários: depois do último', tm.get("k", 1000), "v6")
    // varre todos os timestamps de 0 a 40 contra uma resposta calculada na força bruta
    let fails = 0
    for (let q = 0; q <= 40; q++) {
        let expected = ""
        ts.forEach((t, i) => { if (t <= q) expected = "v" + i })
        if (tm.get("k", q) !== expected) fails++
    }
    check('vários: todos os timestamps de 0 a 40', fails, 0)
}

// Um único valor
{
    const tm = new TimeMap()
    tm.set("x", "only", 10)
    check('um valor: antes', tm.get("x", 9), "")
    check('um valor: exato', tm.get("x", 10), "only")
    check('um valor: depois', tm.get("x", 11), "only")
}

// Desempenho: com get linear isso fica lento; com busca binária é instantâneo
{
    const tm = new TimeMap()
    const N = 100000
    for (let i = 1; i <= N; i++) tm.set("big", "v" + i, i * 2)
    const start = Date.now()
    let fails = 0
    for (let i = 1; i <= N; i++) {
        if (tm.get("big", i * 2 + 1) !== "v" + i) fails++
    }
    const ms = Date.now() - start
    check(`desempenho: ${N} gets em ${ms}ms`, fails, 0)
    if (ms > 500) console.log('     (lento: o get provavelmente está O(n), tente O(log n))')
}
/**/