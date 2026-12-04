const http = require('http');

async function getData(){
    const r = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await r.json();
    return data;
}

const server = http.createServer(async (req, res) => {
        const r = await getData();
        res.end(JSON.stringify(r));
        return;
});

server.listen(4000, () => {
    console.log('Server is running on port 4000');
});
