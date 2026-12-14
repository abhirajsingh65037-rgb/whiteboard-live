
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    maxHttpBufferSize: 5e6
});

const PORT = 3000;

app.use(express.static(path.join(__dirname, "Public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "Public", "Smart-Whiteboard.html"));
});

app.get("/remote", (req, res) => {
    res.sendFile(path.join(__dirname, "Public", "remote.html"));
});

io.on("connection", (socket) => {
    console.log("Device connected:", socket.id);

    socket.on("phone-draw", (data) => {
        socket.broadcast.emit("board-draw", data);
    });

    socket.on("phone-clear", () => {
        socket.broadcast.emit("board-clear");
    });

    socket.on("disconnect", () => {
        console.log("Device disconnected:", socket.id);
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log("Whiteboard server running!");
    console.log("Port:", PORT);
});
