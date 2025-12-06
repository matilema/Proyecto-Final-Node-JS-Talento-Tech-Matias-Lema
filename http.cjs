const http = require("http");

const servidor = http.createServer((request, response) => {

    console.log("request")
    console.log(request)
    console.log("response")
    console.log(response)

})

const PORT = 3000

servidor.listen(PORT, () => console.log("Servidor Iniciado :) "))

