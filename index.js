const http = require("http")

const server = http.createServer( function(req,res){
console.log("Incoming request on port number 8000")
console.log(req.url)
res.writeHead(200)
// res.end(`this Server is Running on Port : ${req.headers.host}!`) 
switch (req.url){
case '/':
    return res.end("this is homepage !") 
case '/contact':
    return res.end("this is Contact Page !") 
case '/about':
    return res.end("this is about Page  !") 
default:
    res.end("You are Lost ")
}
})


server.listen(8000,function(){[
    console.log("this server is running")
]})