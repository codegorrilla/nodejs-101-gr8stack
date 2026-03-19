const eventEmitter = require("events");

const emitter = new eventEmitter();

//registering an event listener
emitter.on("test1", () => {
	console.log("An event has occured in test 1");
});

// emitter.on("test1", () => {
// 	console.log("An event has occured in test 2");
// });

emitter.on("error", (err) => {
	console.error("Error event:", err.message);
});

try {
	emitter.emit("test1");
	emitter.removeListener("test1");
	emitter.emit("test1");
} catch (error) {
	emitter.emit("error", error);
}
