// FS🔴
// const fs = require("fs")

// fs.writeFile("file.text","hello dude!",(err)=>{
//     if(err) console.log(err)
//         else console.log("file created")
// })

// fs.readFile("file.text","utf-8",(err,data)=>{
//     if(err) console.log(err)
//         else console.log("file content:",data)
// })

// fs.appendFile("file.text","\nhey, how are you",(err)=>{
//     if(err) console.log(err)
//         else console.log("Content added")
// })

// fs.unlink("file.text",(err)=>{
//     if(err)console.log(err)
//         else console.log("deleted file")
// })

// fs.mkdir("com.text",(err)=>{
//     if(err) console.log(err)
//         else console.log("folder created")
// })

// fs.rmdir("com.text",(err)=>{
//     if(err) console.log(err)
//         else console.log("folder removed!")
// })

// event emitter🔴
// const EventEmitter = require("events");
// const event = new EventEmitter();

// event.on("greet",()=>{
//     console.log("this is event emitter")
// })
// event.emit("greet")

// ⬜
// const EventEmitter = require("events")
// const event = new EventEmitter();

// event.on("welcome",(name)=>{
//     console.log(`welcome ${name}`)
// })
// event.emit("welcome","alice")

// http🔴
// const http = require("http")
// const server = http.createServer((req,res)=>{
//     res.write("heyy this is from node")
//     res.end();
// });
// server.listen(3000,()=>{
//     console.log("running in port 3000")
// })

// buffer🔴
// const fs = require("fs");
// const stream = fs.createReadStream("sample.txt","utf-8");
// stream.on("data",(chunk)=>{
//     console.log("Recived chunk:",chunk)
// });
// stream.on("end",()=>{
//     console.log("file reading complete!")
// });


// CORS🔴
// const express = require("express");
// const cors = require("cors")
// const app = express();

// app.use(cors());

// app.get("/data",(req,res)=>{
//    res.json({message:"CORS HERE!"})
// })
// app.listen(5000,()=>{
//     console.log("running in port 5000")
// })


// async🔴
// callback⬜
// setTimeout(()=>{
//     console.log("Finished!")
// },2000);
// console.log("Start")

// promise⬜
// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(data => console.log(data))
// .catch(err => console.log(err))


// async&await⬜
// import fetch from "node-fetch";
// async function loadData(){
//    try{
//     let res = await fetch("https://jsonplaceholder.typicode.com/users")
//     let data = await res.json();
//     console.log(data)
//    }catch(err){
//     console.log("Error:",err);
//    }
// }
// loadData();

// import fetch from "node-fetch"
// async function getData(){
//     try{
//         let res = await fetch("https://jsonplaceholder.typicode.com/users")
//         let data = await res.json();
//         console.log(data)
//     }catch(err){
//         console.log(err)
//     }
// }
// getData()


// microtask🔴
// console.log("A");
// setTimeout(()=>{
//    console.log("B")
// },0);
// Promise.resolve().then(()=>{
//    console.log("C")
// });
// console.log("D")


// time queue🔴
// console.log("A")
// setTimeout(()=>{
//     console.log("C")
// },0);
// console.log("B")

// time & microtask queue🔴
// setTimeout(()=>{
//     console.log("Time!")
// },0)

// Promise.resolve()
// .then(()=>console.log("Promise!"))

// I/O queue🔴
// const fs = require("fs")
// console.log("Start")
// fs.writeFile("sample.txt","hello eveyone",()=>{
//     console.log("File write!")
// });
// console.log("End.")


// time q/ promise/ i.o q🔴
// const fs = require("fs")
// setTimeout(()=>{
//     console.log("Time")
// });
// fs.readFile("sample.txt","utf-8",()=>{
//     console.log("file read done!")
// });
// Promise.resolve()
// .then(()=>console.log("Promise"))


// check q🔴
//  setImmediate(()=>{
//     console.log("Immidiate")
// })
// console.log("End")

// time/immidiate🔴
// setTimeout(()=>{
//     console.log("time")
// },0);
// setImmediate(()=>{
//     console.log("immidiate")
// })

// ⬜
// const fs = require("fs")
// fs.readFile("sample.txt",()=>{
// setTimeout(()=>{
//     console.log("Time!")
// },0)
// setImmediate(()=>{
//     console.log("Immidiate!")
// })
// });

// close q🔴
// #1⬜
// const net = require("net")
// const server = net.createServer();

// server.on("close",()=>{
//     console.log("Server Closed!")
// });
// server.listen(3000,()=>{
//     console.log("Server running!")
//     server.close()
// })


//#2⬜
// const fs= require("fs")
// const stream = fs.createReadStream("sample.txt");
// stream.on("close",()=>{
//     console.log("stream closed!")
// });
// stream.close();

// env🔴
// require("dontenv").config();
// const http = require("http");

// const PORT = process.env.PORT || 3000;

// const server = http.createServer((req,res)=>{
//     res.end("server Working...");
// });
// server.listen(PORT,()=>{
//     console.log("Server running on PORT:", PORT)
// });



// CURD🔴
const express = require("express");
const app = express();
app.use(express.json());

let users = [
    {id: 1, name:"alice"},
    {id: 2, name:"adam"}
]

app.get("/users",(req,res) => {
    res.json(users);
});

app.post("/users",(req,res)=>{
    const newUser = {
        id:Date.now(),
        name:req.body.name
    };
    users.push(newUser);
    res.json(newUser);
});

app.put("/users/:id",(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find(u=> u.id === id);

    if(!user) return res.status(404).send("user not found");

    user.name = req.body.name;
    res.json(user);
     });

    app.delete("/users/:id",(req,res)=>{
        const id = Number(req.params.id);
        users = users.filter(u=> u.id !== id);
        res.send("user deleted")
   
});
    app.listen(5000,()=> console.log("server running in port 5000"))

// express🔴

// const express = require("express")
// const app = express();

// app.get("/",(req,res)=>{
//     res.send("Welcome To Express.js")
// })
// app.listen(3000,()=>{
//     console.log("Check Port 3000")
// })

// -----------------------🟩🟦🟪🟨🟧🟥🟫⬛⬜-----------------------------------
// const http = require("http")
// const server = http.createServer((req,res)=>{
//     res.write("Hy gyss")
//     res.end()
// })
// server.listen(3000,()=>{
//     console.log("Server Running in 3000")
// })
 
// promise🔴
// function getData(){
//     return new Promise((resolve,reject)=>{
//         let success = true

//         if(success){
//             resolve("data get successfully!")
//         }else{
//             reject("failed to get data!")
//         }
//     })
// }
// getData()
// .then((data)=>{
//     console.log(data)
// })
// .catch((error)=>{
//     console.log(error)
// })

// async&await🔴
// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Data received")
//         },1000)
//     })
// }
// async function fetchData(){
//     try{
//         const result = await getData();
//         console.log(result)
//     }catch(err){
//         console.log(err)
//     }
// }
// fetchData();


// fs read&write🔴
// const fs = require("fs")

// fs.writeFile("sample.txt","Hello everyone..!",(err)=>{
//     if(err){
//         return console.log(err)
//     }
//     console.log("Write Successfull!")

// fs.readFile("sample.txt","utf-8",(err,data)=>{
//     if(err){
//         return console.log(err)
//     }
//     console.log("File content:",data)
// })    
// })


// emitter🔴
// const EventEmitter = require("events")
// const emitter = new EventEmitter();
// emitter.on("greet",(name)=>{
//     console.log(`Welcome ${name}!`)
// })
// emitter.emit("greet", "Zeenath")


// .env🔴
// require("dotenv").config();

// const http = require("http")
// const PORT = process.env.PORT || 3000;
// const server = http.createServer((req,res)=>{
//     res.end(`server running on ${PORT}`)
// });
// server.listen(3000,()=>{
//     console.log("server running in port 3000")
// })


// express🔴
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Welcome to Express Server!");
// });

// app.post("/user", (req, res) => {
//   const data = req.body;
//   res.send({ message: "User created", data });
// });

// app.put("/user/:id", (req, res) => {
//   const id = req.params.id;
//   res.send({ message: `User ${id} updated` });
// });

// app.delete("/user/:id", (req, res) => {
//   const id = req.params.id;
//   res.send({ message: `User ${id} deleted` });
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });
