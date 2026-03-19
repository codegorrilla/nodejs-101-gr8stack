const http = require('http');
const url = require('url');

const server = http.createServer((req, res)=>{
    // if(req.method === 'GET' && req.url === '/'){
    //     res.writeHead(200, {'content-type': 'text/plain'})
    //     res.end('Welcome to homepage');
    // }else{
    //     res.writeHead(404, {'content-type': 'text/plain'})
    //     res.end('Page not found');
    // }

    // if(req.method === 'POST' && req.url === '/submit'){
    //     let body = '';
    //     req.on('data', (chunk)=>{
    //         body += chunk.toString(); //converts buffer data to string data
    //     });
    //
    //     req.on('end', ()=>{
    //         res.writeHead(200, {'content-type': 'application/json'})
    //         res.end(JSON.stringify({message: 'Data received', data: body}));
    //     });
    // }else{
    //     res.writeHead(404, {'content-type': 'text/plain'})
    //     res.end('Route not found');
    // }

    // if(req.method === 'GET' && req.url.startsWith('/search')){
    //     const queryObj = url.parse(req.url, true).query;
    //
    //     res.writeHead(200, {'content-type': 'application/json'})
    //     res.end(JSON.stringify({message: 'Query received', queryObj}));
    // }else{
    //     res.writeHead(400, {'content-type': 'text/plain'})
    //     res.end('Route not found');
    // }

    if(req.method === 'GET' && req.url.startsWith('/search')){
        const queryObj = url.parse(req.url, true).query;

        res.writeHead(200, {
            'content-type': 'application/json',
            'custom-header': 'Node js development',
            'custom-tracker': '1234'
        })
        res.end(JSON.stringify({message: 'Query received', queryObj}));
    }else{
        res.writeHead(400, {'content-type': 'text/plain'})
        res.end('Route not found');
    }
});

const port = 3001;

server.listen(port, ()=>{
    console.log(`Server started on port ${port}`);
});