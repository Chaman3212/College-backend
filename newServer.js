const url = require("url");
// const http = require("http");
// const fs = require("fs");

// http.createServer((req,res)=>{


//     res.setHeader("Access-Control-Allow-Origin","*");
//     res.write("Server Started");
//     res.write("chirag");
//     res.end();
// }).listen(4000,"localhost",()=>{
//     console.log("Server Start at port 4000");
// });


const address = "https://www.exapmples.com/catefory/search?username=chirag&age=99&password=123456";
const myUrl = new URL(address);
console.log(myUrl);