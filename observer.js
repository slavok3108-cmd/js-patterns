console.log("=== Observer ===");
let news = {
    listeners: [],
    subscribe: function(listener) {
        this.listeners.push(listener);
    },
    publish: function(message) {
        console.log("Новость:", message);
        this.listeners.forEach(listener => listener(message));
    }
};
news.subscribe(function(msg) {
    console.log("Петя получил:", msg);
});
news.subscribe(function(msg) {
    console.log("Маша получила:", msg);
});
news.publish("Сегодня солнечно!");
