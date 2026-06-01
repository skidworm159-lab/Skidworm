const { createServer } = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const hostname = '0.0.0.0';
const port = 3001;

const server = createServer((req, res) => {
    let fileUrl = req.url;
    if (fileUrl === '/') {
        fileUrl = '/calcu.html';
    }

    const filePath = path.join(__dirname, fileUrl);
    const extname = path.extname(filePath);
    let contentType = 'text/html'; 
    
    switch (extname) {
        case '.css':
            contentType = 'text/css';
            break;
        case '.js':
            contentType = 'text/javascript';
            break;
    }
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.statusCode = 404; 
            res.setHeader('Content-Type', 'text/plain');
            res.end('Archivo no encontrado');
            console.error(`No se pudo cargar: ${filePath}`);
            return;
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', contentType);
        res.end(content);
    });
});

server.listen(port, hostname, () => {
    console.log(`Server corriendo en http://${hostname}:${port}/`);
});