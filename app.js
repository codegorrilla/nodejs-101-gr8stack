const fs = require("fs");
// const http = require("http");
// const path = require("path");
// const url = require("url");

//read a file
// fs.readFile("example.txt", "utf8", (err, data) => {
// 	if (err) {
// 		console.error(err);
// 		return;
// 	}

// 	console.log(data);
// });

//write to a file
// const content = "Hello Node.js";
// fs.writeFile("output.txt", content, (err) => {
// 	if (err) {
// 		console.error(err);
// 		return;
// 	}

// 	console.log("File created successfully.");
// });

// const server = http.createServer((req, res) => {
// 	res.statusCode = 200;
// 	res.setHeader("Content-type", "text/plain");
// 	res.end("Hello Node.js");
// });

// server.listen(5174, () => {
// 	console.log("Server running at http://localhost:5174");
// });

//path

// const directory = "/user/local";
// const fileName = "example.txt";

// const fullPath = path.join(directory, fileName);
// console.log(fullPath);

//os
// const os = require("os");
// console.log("Platform:", os.platform());
// console.log("CPU Architecture:", os.arch());
// console.log("Total memory:", os.totalmem() / 1024);
// console.log("Free memory:", os.freemem() / 1024);

// //URL

// const myUrl = new URL("https://example.com:8080/path/name?query=hello#hash");
// console.log("Host", myUrl.host);
// console.log("Path", myUrl.pathname);
// console.log("Search Params", myUrl.searchParams.get("query"));

//Crypto
// const crypto = require("crypto");

// const hash = crypto.createHash("SHA256");
// hash.update("Hello Node.js");

// console.log(hash.digest("hex"));

//custom module
// const sayHello = require("./greetings");

// const message = sayHello("Developers");
// console.log(message);

//exporting multiple modules
// const math = require("./math");
// console.log(math.add(1, 2));
// console.log(math.subtract(10, 5));

//how to use third-party modules/packages with npm
// const lodash = require("lodash"); // we can run multiple ops on arrays and strings

// const numbers = [1, 2, 3, 4, 5];
// const reversed = lodash.reverse(numbers);
// console.log(reversed);

// const readableStream = fs.createReadStream("example.txt", {
// 	encoding: "utf8",
// });

// readableStream.on("data", (chunk) => {
// 	console.log(chunk);
// });

// readableStream.on("end", () => {
// 	console.log("Finished reading the file");
// });

// readableStream.on("error", (err) => {
// 	console.error("Error", err);
// });

// const writableStream = fs.createWriteStream("output-2.txt");

// writableStream.write("Hello ");
// writableStream.write("world!");
// writableStream.end();
// writableStream.on("finish", () => {
// 	console.log("Finished writing to the file");
// });
// writableStream.on(error, (err) => {
// 	console.log("Error", err);
// });

// const newContent = "Hello, I'm Sanjib";

// fs.writeFile("output-3.txt", newContent, (err) => {
// 	if (err) {
// 		console.error("Error", err);
// 		return;
// 	}

// 	console.log("New file created successfully.");
// });

// fs.readFile("output-3.txt", "utf8", (err, data) => {
// 	if (err) {
// 		console.log("Error", err);
// 		return;
// 	}

// 	console.log(data);
// });

// //Piping stream
// const readableStream = fs.createReadStream("example.txt");
// const writableStream = fs.createWriteStream("example-output.txt");

// readableStream.pipe(writableStream);
// writableStream.on("finish", () => {
// 	console.log("File copied successfully");
// });

//How to perform ops in large file
// const readLine = require("readline");

// const readableStream = fs.createReadStream("example.txt");
// const rl = readLine.createInterface({ input: readableStream }); // to read line by line
// rl.on("line", (line) => {
// 	console.log("Line:", line);
// });

// rl.on("close", () => {
// 	console.log("Finished processing the file");
// });

// fs.mkdir("newDirectory", (err) => {
// 	if (err) {
// 		return console.log("Error creating directory", err);
// 	}

// 	console.log("Direcrory created Successfully");
// });

// fs.mkdirSync("newSyncDirectory");
// console.log("Direcrory created Successfully");

// fs.readdir("./", (err, files) => {
// 	if (err) {
// 		return console.log("Error in accessing the directory", err);
// 	}

// 	console.log("Directory content", files);
// });

// const files = fs.readdirSync("./");
// console.log(files);

// const dirName = "newDirectory3";

// if (fs.existsSync(dirName)) {
// 	console.log("Directory exists");
// } else {
// 	console.log("Direcrory does not exist.");
// }

// fs.rmdir("newDirectory2", (err) => {
// 	if (err) {
// 		return console.error("Error removing directory", err);
// 	}

// 	console.log("Directory removed successfully.");
// });

fs.rm("newDirectory2", { recursive: true }, (err) => {
	if (err) {
		return console.error("Error removing directory", err);
	}

	console.log("Directory removed successfully.");
});
