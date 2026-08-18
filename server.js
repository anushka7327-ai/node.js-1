const http = require("http");
const users = [
    {id:101 , name:"Alex" ,email:"adhwkle#@133"},
    {id:102 , name:"Rahul" ,email:"adhwkle#@134"},
    {id:103 , name:"Paru" ,email:"adhwkle#@13353"},
    {id:104 , name:"Kashu" ,email:"adhwkle#@1334"},
]
const server = http.createServer((req,res)=>{
    // console.log(req.url);
    // console.log(req.headers);
    if(req.url=="/" && req.method=="GET"){
        res.writeHead(200,{"Content-type": "text/html"});
        res.write("<h1>welcome to home page</h1>");
        res.end();
    }else if(req.url=="/about"&& req.method=="GET"){
        res.writeHead(200,{"Content-type": "text/html"});
        res.write("<h1>welcome to home page</h1>");
        res.end();
    }else if(req.url=="/contact"&& req.method=="GET"){
    res.writeHead(200,{"Content-type": "text/html"});
        res.write("<h1>welcome to home page</h1>");
        res.end();
    } 
    let body = "";
    req.on("data",(chunk)=>{
        body+=chunk;
    });
    req.on("end", ()=> {
        const user = JSON.parse(body);
        users.push(user);
        res.writeHead(201,{"Content-Type":"application/json"});
        res.write(JSON.stringify({"success":"message","user created successful"}))
        res.end();
    })


})