import * as http from "http";

const port = 8080;

console.log("Hello world!");

const server = http.createServer((req, res) => {
    res.write("Hello caller!");
    res.end();
});

server.on("error", (error) => {
    console.log("Something went wrong", error);
});

server.on("listening", () => {
    console.log("Server is listening on port " + port);
});

server.listen(port);