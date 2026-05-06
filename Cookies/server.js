const express = require('express');
const app = express();
const cookieParaser = require('cookie-parser');

app.use(cookieParaser());

app.get('/set-cookies',(req,res)=>{
    res.cookie("name","sectionFc",{
        maxAge:24*60*60*1000,

        httpOnly:true,
        secure:false

    })

    
})




app.get('/get-cookie',(req,res)=>{


    res.send(req.cookies);
    
})

app.get('/get-cookie',(req,res)=>{


    res.send(req.cookies);
})

app.listen(3000,()=>{
    console.log("app is listining on port 3000");
})