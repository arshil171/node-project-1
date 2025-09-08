const http = require("http")
const fs = require("fs")
const PORT = 8080

const server = http.createServer((req, res) => {
 

    let fileName = ""

    switch (req.url) {
        case "/":
            fileName = "home.html"
            break

        case "/about":
            fileName = "about.html"
            break

        case "/contact":
            fileName = "contact.html"
            break

        case "/fetures":
            fileName = "fetures.html"
            break

        default:
          
            break
    }

    fs.readFile(fileName, (err, data) => {
        if (!err) {
           res.end(data)
        }
    })

})

server.listen(PORT, (err) => {
    if (err) {
        console.log("Server is not Running")
        return
    }
    console.log(`Server is Running at Port : ${PORT}`)

})