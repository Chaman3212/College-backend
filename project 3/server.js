const http = require("http");
const fs = require("fs");
const url = require("url");
const address  = "https://localhost:3000//category"
const myUrl = new URL(address);

http.createServer((req,res)=>{
    const date = new Date();
    if(req.url==="/favicon.ico"){
        res.writeHead(204);
        res.end();
        return;
    }
    else if(req.url==="/home"){
        fs.appendFile("log.txt",`${date} - ${myUrl} - ${req.url}`
        ,(err)=>{console.log("log added")})
        res.write("Welcome to home page");
        res.end();
        

    }
    else if(req.url==="/about-us"){
        fs.appendFile("log.txt",`${req.url}`
        ,(err)=>{console.log("log added")})
        res.write("Welcome to about-us page");
        res.end();
        
    }
   
    fs.appendFile("log.txt",`${date,myUrl}`
    ,(err)=>{console.log("log added")})
    res.setHeader("Access-Control-Allow-Origin","*");
    res.setHeader("Chirag","88800");
    res.write("Server Started Successfully");
    res.end();
}).listen(3000,"localhost",()=>{
    console.log("Server Start at port 3000");
});