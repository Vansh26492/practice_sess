const http = require('http')

// using return statement
// const server = http.createServer((req,res)=>{
//     if(req.url === '/'){
//       res.end('Hello this is our first ig second server')
//       return;
//     }
//     if(req.url === '/about'){
//         res.end('welcome to the about page of our site')
//         return;
//     }
//     res.end(`
//         <h1>Oops!</h2>
//         <p>Webpage not found</p>
//         <a href="/"> Back Home</a>`)    
// })

//using else if else

const server = http.createServer((req,res)=>{
    if(req.url === '/'){
      res.end('Hello this is our first ig second server')
     
    }
    else if(req.url === '/about'){
        res.end('welcome to the about page of our site')
   
    }
     else {
        res.end(`
        <h1>Oops!</h2>
        <p>Webpage not found</p>
        <a href="/"> Back Home</a>`) 
     }   
})

server.listen(5000);