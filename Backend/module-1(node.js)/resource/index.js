const http = require('http');

const server = http.createServer((req, res) => {
        res.write('Hello World');
        res.end();
        return;
});

server.listen(4000, () => {
    console.log('Server is running on port 4000');
});
