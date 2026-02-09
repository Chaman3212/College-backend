// const fs = require("fs");
// // const fd = fs.openSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt","w+");
// // fs.writeSync(fd, "Hey i am learning fs module 22");
// // const buffer=Buffer.alloc(50);
// // const data =fs.readSync(fd,buffer,0,buffer.length,0);
// // console.log(buffer.toString("utf-8",0,data));


// // fs.writeFileSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt", "Hey i a chirag",{flag:"w"});
// // console.log(fs.readFileSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt", "utf-8"));
// // const fa = fs.appendFileSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt", "Hey i a chirag", {flag:"a"});



// // //for renaming file-------------
// // fs.renameSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt",
// // "C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\chirag.txt");


// // //for create a new file and copy the data of old file in new file 
// // fs.cpSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\chirag.txt",
// // "C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt")


// // //for delete a file
// // fs.unlinkSync("C:\\Users\\chama\\OneDrive\\Desktop\\College Backend\\secfs.txt")
// fs.readFile("demo.txt", "utf-8", (err, data) => {
//     if (err) {
//         console.log(err);
//         return;
//     }

//     for (let ch of data.split("\n")) {
//         console.log(ch); // character by character
//     }
// });


