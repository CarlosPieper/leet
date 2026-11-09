class Graph {
    constructor() {
        this.adjacencyList = {}
    }

    addVertex(vertex) {
        if (!this.adjacencyList[vertex]) {
            this.adjacencyList[vertex] = []
            return true
        }
        return false
    }

    addEdge(vertex1, vertex2) {
        if (this.adjacencyList[vertex1] && this.adjacencyList[vertex2]) {
            this.adjacencyList[vertex1].push(vertex2)
            this.adjacencyList[vertex2].push(vertex1)
            return true
        }
        return false
    }

    removeEdge(vertex1, vertex2) {
        if (this.adjacencyList[vertex1] && this.adjacencyList[vertex2]) {
            this.adjacencyList[vertex1] = this.adjacencyList[vertex1].filter(v => v !== vertex2)
            this.adjacencyList[vertex2] = this.adjacencyList[vertex2].filter(v => v !== vertex1)
            return true
        }
        return false
    }

    removeVertex(vertex){
        if (!this.adjacencyList[vertex]) {
            return undefined
        }

        while (this.adjacencyList[vertex].length) {
            let temp = this.adjacencyList[vertex].pop()
            this.removeEdge(vertex, temp)
        }

        delete this.adjacencyList[vertex]

        return this
    }
}

let test = new Graph()
console.log(test.addVertex("A"))
console.log(test.addVertex("B"))
console.log(test.addVertex("C"))
console.log(test.addVertex("D"))

console.log(test.addEdge("A", "B"))
console.log(test.addEdge("A", "C"))
console.log(test.addEdge("A", "D"))
console.log(test.addEdge("B", "D"))
console.log(test.addEdge("C", "D"))

console.log(test)

console.log(test.removeVertex("D"))

console.log(test)

console.log(test.removeVertex("D"))