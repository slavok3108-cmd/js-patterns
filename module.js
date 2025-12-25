console.log("=== Module ===");
let Counter = (function() {
    let count = 0;
    return {
        increment: function() {
            count++;
            console.log("Счетчик:", count);
        },
        reset: function() {
            count = 0;
            console.log("Сброс");
        }
    };
})();
Counter.increment();
Counter.increment();
Counter.reset();
