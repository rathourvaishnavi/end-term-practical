//Node.js HTTP Server (core mmodules only)
//create a HTTP server using only Node.js core Modules (no Express no npm packages).The server must run on port 3000 and support the following nodes:
//Get?Updateuser Append a new visitor entry with the current timestamp to visitor.log);
//GET?userlog REad and return the full contentof visitor.log
//Post/backup 
//GET/Clearlog
//GET/serverinfo
 
const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer((req, res) => {

    if (req.url === '/updateUser') {
        fs.appendFileSync('visitors.log'6);
        res.end('User added');
    }

    else if (req.url === '/saveLog') {
        const data = fs.readFileSync('visitors.log', 'utf-8');
        res.end(data);
    }

    else if (req.url === '/backup' && req.method === 'POST') {
        fs.copyFileSync('visitors.log', 'backup.log');
        res.end('Backup done');
    }

    else if (req.url === '/clearLog') {
        fs.writeFileSync('visitors.log', '');
        res.end('Log cleared');
    }
    else {
        res.end('Not found');
    }

}).listen(3000);