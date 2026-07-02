import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const reportsDir = path.join("reports");
const filePath = path.join(reportsDir, "employees.txt");

await fs.mkdir(reportsDir, {recursive:true});
const server = http.createServer(async (req,res) => {
    
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to Employee management system");
    }
    else if (req.url === "/add") {
        const employeeData = "ID : 101\nName:John\nDepartment : IT\n";
        await fs.appendFile(filePath,employeeData);
        res.end("Employee added successfull");
    }
    else if (req.url === "/employees") {
        try {
            const data = await fs.readFile(filePath, "utf8");
            res.end(data);

        }
        catch {
            res.end("error");
        }
    }
    else if (req.url === "/system"){
        const systemInfo = 
            `Operating System : ${os.platform()}\n\n` +
            `Architecture : ${os.arch()}\n\n` +
            `Home Directory : ${os.homedir()}\n\n` +
            `Total Memory : ${os.totalmem()}\n\n` +
            `Free Memory : ${os.freemem()}`;
        res.end(systemInfo);
    }
    else {
        res.writeHead(404, { "content-type": "text/plain"});
        res.end("404 error");
    }
    
});

server.listen(3000);