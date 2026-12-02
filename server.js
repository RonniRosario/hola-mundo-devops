
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    res.end(`
        <html>
            <head>
                <title>Hola Mundo - DevOps</title>
            </head>
            <body style="font-family: Arial; text-align: center; margin-top: 100px;">
                <h1>¡Hola Mundo!</h1>
                <h2>Mi primera aplicación con Docker</h2>
                <p>Práctica de DevOps - ITLA</p>
            </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
