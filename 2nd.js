const fs =  require("fs");



const fd = fs.openSync("C:\Users\chama\OneDrive\Desktop\College Backend\secfs.txt","w+");
fs.writeSync(fd,"Hey i am learning fs module");
fs.readSync(fd,Buffer.alloc());



