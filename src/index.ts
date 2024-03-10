import * as http from "http";

const port = 8080;

const server = http.createServer((req, res) => {
    res.write("Hello caller!");
    res.end();
});

server.on("error", (error) => {
    console.log("Something went wrong", error);
});

server.on("listening", () => {
    console.log("Server is listening");
});

server.listen(port);