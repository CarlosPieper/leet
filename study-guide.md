# Guia de Estudos — Algoritmos e Estruturas de Dados

---

## Etapa 1 — Diagnóstico e fundamentos (semana 1)

Antes de partir para questões difíceis, o foco é identificar quais padrões já estão realmente dominados.

Hash Maps, Sliding Window, Two Pointers, Binary Search, Linked Lists e árvores já foram estudados anteriormente, portanto esses assuntos não partem do zero.

> **Objetivo:** reconhecer quando usar cada estrutura e justificar a escolha.

| Dia | Conteúdo       | Exercício                                              |
|:---:|----------------|--------------------------------------------------------|
| 1   | Hash Map / Set | Two Sum (#1)                                           |
| 2   | Frequency Map  | Valid Anagram (#242)                                   |
| 3   | Two Pointers   | Valid Palindrome (#125)                                |
| 4   | Sliding Window | Longest Substring Without Repeating Characters (#3)    |
| 5   | Revisão        | Refazer 2 questões sem consulta                        |

No quinto dia, o critério não é apenas conseguir resolver, mas também conseguir explicar:

- Qual era o problema?
- Qual padrão foi identificado?
- Por que aquela estrutura foi escolhida?
- Qual é a complexidade de tempo e espaço?
- Quais casos extremos poderiam quebrar a solução?

---

## Etapa 2 — Padrões intermediários (semana 2)

Problemas que exigem mais raciocínio.

| Dia | Conteúdo       | Exercício                                  |
|:---:|----------------|--------------------------------------------|
| 1   | Prefix Sum     | Product of Array Except Self (#238)        |
| 2   | Sliding Window | Minimum Size Subarray Sum (#209)           |
| 3   | Sliding Window | Subarray Product Less Than K (#713)        |
| 4   | Binary Search  | Search in Rotated Sorted Array (#33)       |
| 5   | Revisão        | Refazer 2 questões sem ajuda               |

> **Ponto-chave:** identificar o padrão **antes** de começar a programar.

Por exemplo, diante de um array e uma condição envolvendo elementos consecutivos, evitar partir direto para loops aninhados.

**Perguntas a considerar:**

- Existe uma janela que pode ser expandida e reduzida?
- É possível manter um estado acumulado?
- É necessário consultar informações anteriores?
- Existe alguma propriedade que permite busca binária?

Essa capacidade de reconhecer padrões é o que se busca desenvolver.

---

## Etapa 3 — Estruturas de dados e algoritmos (semana 3)

Ampliação do repertório.

| Dia | Conteúdo    | Exercício                    |
|:---:|-------------|------------------------------|
| 1   | Stack       | Valid Parentheses (#20)      |
| 2   | Stack       | Daily Temperatures (#739)    |
| 3   | Linked List | Reverse Linked List (#206)   |
| 4   | Linked List | Linked List Cycle (#141)     |
| 5   | Revisão     | Implementação sem consulta   |

Não basta saber implementar uma Linked List: é preciso entender **manipulação de referências**, **condições de parada** e **invariantes**.

Especialmente em pair programming, um erro de ponteiro pode consumir boa parte da entrevista.

---

## Etapa 4 — Árvores, grafos e matrizes (semana 4)

Problemas que exigem raciocínio recursivo e exploração de estruturas.

| Dia | Conteúdo      | Exercício                                   |
|:---:|---------------|---------------------------------------------|
| 1   | Tree DFS      | Maximum Depth of Binary Tree (#104)         |
| 2   | Tree DFS      | Same Tree (#100)                            |
| 3   | Tree BFS      | Binary Tree Level Order Traversal (#102)    |
| 4   | Graph DFS/BFS | Max Area of Island (#695)                   |
| 5   | Revisão       | Resolver 1 questão de árvore e 1 de matriz  |

**Pontos principais a dominar:**

- DFS recursivo e iterativo
- BFS utilizando Queue
- Como identificar condições de visita
- Como evitar visitar o mesmo nó repetidamente
- Complexidade de exploração de árvores e grafos

---

## Etapa 5 — Problemas mais difíceis e Dynamic Programming (semana 5)

Problemas que podem aparecer em entrevistas mais exigentes.

| Dia | Conteúdo                | Exercício                         |
|:---:|-------------------------|-----------------------------------|
| 1   | Dynamic Programming     | Climbing Stairs (#70)             |
| 2   | Dynamic Programming     | House Robber (#198)               |
| 3   | Matrix / DP             | Maximal Square (#221)             |
| 4   | Sliding Window avançado | Minimum Window Substring (#76)    |
| 5   | Revisão                 | Refazer 1 Medium sem ajuda        |

---

## Processo para cada exercício

O objetivo não é aprender todos os algoritmos existentes, e sim seguir um processo consistente em cada exercício.

### 1. Primeira tentativa — sem ajuda

Ler o enunciado e tentar resolver. Sem procurar a solução nem ver discussões. Reservar entre **25 e 35 minutos** para raciocinar.

### 2. Em caso de bloqueio, pedir uma dica pequena

Não pedir a solução — apenas uma pista sobre o padrão ou o raciocínio necessário. A implementação continua sendo responsabilidade própria.

### 3. Implementar e testar

Testar exemplos, casos extremos e entradas vazias, quando aplicável.

### 4. Analisar a complexidade

Identificar o Big O de tempo e espaço. Verificar se existe uma solução melhor.

### 5. Refazer depois de 2 ou 3 dias

Sem olhar o código anterior. Se não for possível reproduzir o raciocínio, o problema ainda não está dominado.

---

> ⚠️ **Regra:** questão resolvida somente depois de ver a solução **não conta** como dominada.
