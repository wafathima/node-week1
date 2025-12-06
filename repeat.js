// fs🟩
// const fs = require("fs")
// fs.readFile("sample.txt","utf-8",(err,data)=>{
//     if(err) console.log(err)
//         else console.log("Content:",data)
// })

// write🟩
// const fs = require("fs")
// fs.writeFile("sample.txt","how are you?",(err)=> {
//     if(err) console.log(err)
//         else console.log("File written")
// })

// add🟩
// const fs = require("fs")
// fs.appendFile("sample.txt","\n i'm wafa fathima",(err)=>{
//     if(err) console.log(err)
//         else console.log("Line added")
// })

// delete🟩
// const fs = require("fs")
// fs.unlink("hello.txt",(err)=>{
//     if(err) console.log(err)
//         else console.log("File deleted")
// })

// create🟩
// const fs= require("fs")
// fs.mkdir("myFolder",(err)=>{
//     if(err) console.log(err)
//         else console.log("File created!")
// })

// read folder🟩
// const fs = require("fs")
// fs.readdir(".",(err,files)=>{
//    if(err)  console.log(err)
//     else console.log(files)
// })

// eventemittr🟩
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("greet",()=>{
//     console.log("hello gys")
// })
// emitter.emit("greet")

// ⬜
//  const EventEmitter = require("events")
//  const emitter = new EventEmitter();
//  emitter.on("welcome",(name)=>{
//     console.log(`welcome ${name}!`)
//  })
//  emitter.emit("welcome","laila")

// ⬜
//  const EventEmitter = require("events")
//  const emitter = new EventEmitter();
// emitter.on("start",(err)=>{
//     console.log("process started!")
// });
// emitter.on("start",(err)=>{
//     console.log("process fisished!")
// });
// emitter.emit("start")


// http🟩
// const http = require("http")
// const server = http.createServer((req,res)=>{
//     res.writeHead(200,{"Content-Type":"text/plain"});
//     res.end("Hello its my node.js")
// });
// server.listen(3000,()=>{
//     console.log("Running in 3000")
// })


// stream🟩
// const fs = require("fs")
// const stream = fs.createReadStream("sample.txt","utf-8");
// stream.on("data",(chunk)=>{
//     console.log("Chunks:",chunk)
// })
// stream.on("end",()=>{
//     console.log("File Read finished!")
// })


// ⬜
// const fs = require("fs")
// const stream = fs.createWriteStream("sample.txt")
// stream.write(" hello im wafa\n");
// stream.write("im 17yrs old \n");
// stream.write("im an artist");
// stream.end();

// cors🔴
// const express = require("express")
// const cors = require("cors")

// const app = express();
// app.use(cors());

// app.get("/",(req,res)=>{
//     res.end("Cors is Working...")
// });
// app.listen(5000)

// async🔴
// ⬜
// console.log("start");
// setTimeout(()=>{
//     console.log("end")
// },1000);
// console.log("finish")

// ⬜
// let p = new Promise((resolve)=>{
//     setTimeout(()=> resolve("okey!"))
// })
// p.then(result => console.log(result))

// ⬜
// function wait(){
//     return new Promise(resolve =>{
//         setTimeout(()=> resolve ("finish!"),1000)
//     });
// }
// async function run(){
//    console.log("start")
//    let result = await wait();
//    console.log(result)
//    console.log("end!")
// };
// run();

// ⬜
// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(data => console.log(data))

// network I/O🔴
// const http = require("http")
// const server = http.createServer((req,res)=>{
//     res.end("Hello from server!")
// })
// server.listen(4000)

// queue🔴
// setTimeout(()=> console.log("Time"),0);
// setImmediate(()=> console.log("Immideate"))
// Promise.resolve().then(()=> console.log("promise"));
// const fs = require("fs")
// fs.readFile(__filename,()=> console.log("I/O"))

// .env🔴
// require("dotenv").config();
// const express = require("express")
// const app = express();

// const PORT = process.env.PORT || 3000;

// app.get("/",(req,res)=>{
//     res.send('hello')
// });
// app.listen(PORT,()=>{
//     console.log("running in port 3000")
// })



const http = require("http")
const server = http.createServer((req,res)=>{
    res.end("hello")
})
server.listen(3000,()=>{
    console.log("running in port 3000")
})