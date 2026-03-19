const http = require("http");
const url = require("url");
const queryString = require("querystring");

// const logRequest = (req, res, next) => {
// 	console.log(`${req.method} request made to ${req.url}`);
// 	next(req, res);
// };

// const routes = {
// 	"/": (req, res) => {
// 		res.writeHead(200, { "content-type": "text/plain" });
// 		res.end("Welcome to the Home page");
// 	},

// 	"/about": (req, res) => {
// 		res.writeHead(200, { "content-type": "text/plain" });
// 		res.end("Welcome to the About page");
// 	},

// 	"/notfound": (req, res) => {
// 		res.writeHead(400, { "content-type": "text/plain" });
// 		res.end("Page not found.");
// 	},
// };

const server = http.createServer((req, res) => {
	// logRequest(req, res, (req, res) => {
	// 	const { pathname } = url.parse(req.url);

	// 	if (pathname.startsWith("/user/")) {
	// 		const userId = pathname.split("/")[2];

	// 		res.writeHead(200, { "content-type": "text/plain" });
	// 		res.end(`User ID: ${userId}`);
	// 	} else if (routes[pathname]) {
	// 		routes[pathname](req, res);
	// 	} else {
	// 		res.writeHead(400, { "content-type": "text/plain" });
	// 		res.end("Page not found.");
	// 	}
	// });
	if (req.method === "POST" && req.url === "/submit") {
		let data = "";

		req.on("data", (chunk) => {
			data += chunk;
		});

		req.on("end", () => {
			const parsedData = queryString.parse(data);
			res.writeHead(200, { "content-type": "application/json" });
			res.end(JSON.stringify({ message: "Form data received", parsedData }));
		});
	}
});

const port = 4001;

server.listen(port, () => {
	console.log(`Server running successfully at ${port}`);
});
