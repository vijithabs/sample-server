
let http = require("http")

const fs = require("fs")




let server = http.createServer((req, res) => {

    if (req.url == "/index.html" || req.url == "/") {
        fs.readFile("index.html", "utf8", (err, data) => {
            if (err) {
                res.end(err)

            } else {
                res.end(data)
            }

        })
    }
    if (req.url == "/file") {
        fs.readFile("file.json", "utf8", (err, data) => {
            if (err) {
                res.end(err)

            } else {
                res.end(data)
            }


        })
    }



    if (req.url == "/image") {
        fs.readFile("car.jpg", (err, data) => {
            res.end(data)

        })
    }
    if (req.url=="/style") {
        fs.readFile("style.css", "utf8" , (err,data)=>{
            res.end(data)
        })

        
        
    }
})


server.listen(2000, (err) => {
    if (err) {
        console.log(err);

    }
    console.log("server connected");

})