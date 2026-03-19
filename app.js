const fs = require("fs");

// const readableStream = fs.createReadStream("example.txt", { encoding: "utf8" });

// readableStream.on("data", (chunk) => {
// 	console.log(chunk);
// });

// readableStream.on("end", () => {
// 	console.log("Finished reading the file");
// });

// readableStream.on("error", (er) => {
// 	console.error("Error", er);
// });

// const writableStream = fs.createWriteStream("hello2.txt");

// writableStream.write("Hello");
// writableStream.write(" World!");
// writableStream.end();

// writableStream.on("finish", () => {
// 	console.log("Finished writing the file");
// });

// const readableStream = fs.createReadStream("example.txt");
// const writableStream = fs.createWriteStream("example-output-2.txt");

// readableStream.pipe(writableStream);

// writableStream.on("finish", () => {
// 	console.log("File copied succedssfully");
// });

// const readline = require("readline");

// const readableStream = fs.createReadStream("example.txt");

// const rl = readline.createInterface({ input: readableStream });

// rl.on("line", (line) => {
// 	console.log("Line", line);
// });

// rl.on("close", () => {
// 	console.log("Finished processing the file.");
// });

// fs.mkdir("newDirectory-2", (error) => {
// 	if (error) {
// 		return console.error("Error creating directory:", error);
// 	}

// 	console.log("Directory created successfully");
// });

// fs.mkdirSync("directory2-sync");
// console.log("Directory created successfully with mkdirSync");

// fs.readdir("newDirectory", (err, files) => {
// 	if (err) {
// 		console.error("Error", err);
// 		return;
// 	}

// 	console.log("Directory content", files);
// });

// const files = fs.readdirSync("./");
// console.log("Directory content", files);

// const dirName = "Directory-Sync";

// if (fs.existsSync(dirName)) {
// 	console.log("Directory exists");
// } else {
// 	console.log("Directory does not exist");
// }

// fs.rmdir("newDirectory", (err) => {
// 	if (err) {
// 		console.error("Error removing directory", err);
// 		return;
// 	}
// 	console.log("Directrory removed successfully");
// });

//if the directory has content
// fs.rm("newDirectory", { recursive: true }, (err) => {
// 	if (err) {
// 		return console.error("Error removing directory", err);
// 	}

// 	console.log("Directory removed successfully.");
// });

// fs.rename("directory-sync", "newDirectory", (err) => {
// 	if (err) {
// 		return console.error("Error while renaming the folder", err);
// 	}

// 	console.log("Successfully renamed the folder.");
// });

// fs.stat("example.txt", (err, stats) => {
// 	if (err) {
// 		return console.error("Error reading the directory", err);
// 	}

// 	console.log("Directory stats", stats);
// 	console.log("is Directory", stats.isDirectory());
// });

// fs.watch("./", (eventType, fileName) => {
// 	console.log(`Event: ${eventType}`);

// 	if (fileName) {
// 		console.log(`Filename: ${fileName}`);
// 	}
// });

fs.writeFile("server.js", "", (err) => {
	if (err) {
		return console.error("Error creating the file", err);
	}

	console.log("File created successfully.");
});
