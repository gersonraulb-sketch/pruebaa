const http = require('http');
const server = http.createServer((req, res) => {
    if (req.url === '/primero') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Primera vista url');
    } else if (req.url === '/segundo') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Segunda vista url');
    } else if (req.url === '/tercero') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Tercera vista url');
    } else if (req.url === '/cuarto') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Cuarta vista url');
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('No encontrado');
    }
});

const port = 3000;
server.listen(port, () => {
    console.log(`el servidor esta corriendo en http://localhost:${port}`);
});

