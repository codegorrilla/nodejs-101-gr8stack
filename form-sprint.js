const http = require("http");
const url = require("url");
const queryString = require("querystring");

const server = http.createServer((req, res) => {
	if (req.method === "POST" && req.url === "/submit") {
		let data = "";

		req.on("data", (chunk) => {
			data += chunk;
		});

		req.on("end", () => {
			const parsedData = queryString.parse(data);
			res.writeHead(200, { "content-type": "application/json" });
			res.end(
				JSON.stringify({ message: "Form submitted successfully", parsedData }),
			);
		});
	}
});

server.listen(3003, () => {
	console.log(`Server running successfully at 3003`);
});
