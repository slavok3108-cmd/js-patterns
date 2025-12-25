console.log("=== Decorator ===");
function hello(name) {
    console.log("Привет, " + name);
}
function logger(func) {
    return function(name) {
        console.log("--- Начало ---");
        func(name);
        console.log("--- Конец ---");
    };
}
let loggedHello = logger(hello);
loggedHello("Иван");
