console.log("=== Factory ===");
function createProduct(type, name) {
    if (type === "book") {
        return {type: "Книга", name: name, price: 500};
    } else if (type === "toy") {
        return {type: "Игрушка", name: name, price: 300};
    }
}
let book = createProduct("book", "JavaScript");
let toy = createProduct("toy", "Мяч");
console.log("Книга:", book);
console.log("Игрушка:", toy);
