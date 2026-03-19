const http = require("http");
const url = require("url");

//Middleware function for logging request
// function logRequest(req, res, next){
//     console.log(`${req.method} request made to ${req.url}`);
//     next(req, res);
// }

//Route handler => dynamic routes
const routes = {
	"/": (req, res) => {
		res.writeHead(200, { "content-type": "text/plain" });
		res.end("Welcome to home page");
	},
	"/about": (req, res) => {
		res.writeHead(200, { "content-type": "text/plain" });
		res.end("Welcome to about page");
	},
	"/notfound": (req, res) => {
		res.writeHead(400, { "content-type": "text/plain" });
		res.end("Page not found.");
	},
};

const server = http.createServer((req, res) => {
	// const {pathname} = url.parse(req.url);
	//
	// if(routes[pathname]){
	//     routes[pathname](req,res)
	// } else{
	//     routes['/notfound'](req, res)
	// }
	/// /user/1234
	// if(pathname.startsWith('/user/')){
	//     const userId = pathname.split('/')[2];
	//     res.writeHead(200, {'content-type': 'text-plain'});
	//     res.end(`User Id: ${userId}`);
	// }else{
	//     res.writeHead(404, {'content-type': 'text/plain'});
	//     res.end('Route not found.')
	// }
	// logRequest(req, res, (req, res)=>{
	//     const {pathname} = url.parse(req.url);
	//
	//
	//
	//     if(pathname.startsWith('/user/')){
	//         const userId = pathname.split('/')[2];
	//         res.writeHead(200, {'content-type': 'text-plain'});
	//         res.end(`User Id: ${userId}`);
	//     }else if(routes[pathname]){
	//         routes[pathname](req, res);
	//     }else{
	//         res.writeHead(404, {'content-type': 'text/plain'});
	//         res.end('Route not found.')
	//     }
	// if(routes[pathname]){
	//     routes[pathname](req,res)
	// } else{
	//     routes['/notfound'](req, res)
	// }
});

const port = 3002;

server.listen(port, () => {
	console.log(`Server is running at ${port}`);
});
