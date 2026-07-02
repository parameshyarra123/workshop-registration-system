import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { EventEmitter } from "node:events";
import {createReadStream } from "node:fs";

const dataDir = path.join("data");
const filePath = path.join(dataDir, "participants.txt");

await fs.mkdir(dataDir, { recursive: true });

const registrationEmitter = new EventEmitter();

registrationEmitter.on("participantRegistered", (name) => {
    console.log(`New participant :${name}`);
});

const server = http.createServer(async (req,res) => {

    if(req.url === "/faviconm.ico") {
        res.writeHead(204);
        res.end();
    }
    
    const parsedUrl = new URL(req.url, "http://localhost:3000");
    const pathname = parsedUrl.pathname;

    if(pathname === "/") {
        res.writeHead(200, {"content-Type" : "text/plain"});
        res.end("Welcome to Participant Management System");
    }
    else if (pathname=='/register'){
        const name=parsedUrl.searchParams.get("name");
        const course=parsedUrl.searchParams.get("course");

        if(name&&course){
            const participantData= `Name:${name} course:${course}\n\n`;
            await fs.appendFile(filePath, participantData);
            registrationEmitter.emit("participantRegistered",name);
            res.writeProcessing(200, {"content-Type":"text/plain"});
            res.end("partipant register success");
        }
    }
    else if (pathname === "/participants") {
        try{
            const data = await fs.readFile(filePath, "utf8");
            res.writeHead(200, {"content-Type":"text/plain"});
            res.end(data);
        }
        catch{
            res.writeHead(200, {"content-Type":"text/plain"});
            res.end("no participants found");
        }
    }
    else if (pathname === "/system") {
        const systemInfo = 
            `Operating System: ${os.platform()}\n` +
            `Architecture: ${os.arch()}\n` +
            `Hostname: ${os.hostname()}\n` +
            `Home Directory: ${os.homedir()}`;
            
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end(systemInfo);
    }
    else if(pathname === "/download-report") {
        res.writeHead(200, {"content-Type":"text/plain","content-Disposition": "attachment; filename=participants.txt"

        });
        const fileStream=createReadStream(filePath);
        fileStream.on("error", () =>{
            res.end("no report");
        })
        fileStream.pipe(res);
    }
    else{
        res.writeHead(404, {"content-type" : "text/plain"});
        res.end("404 error");
    }
});
server.listen(3000);