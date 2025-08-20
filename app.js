const express = require('express');
const app = express()
const http = require('http');
const path = require('path');
const socketio = require("socket.io")

const server = http.createServer(app);
const io = socketio(server);

app.get("/", function(_, res){
  res.render("index");
});

//ejs

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
//socket server
io.on("connection", function(socket) {
  socket.on("send-location", function(data) {
   io.emit("receive-location",{id : socket.id, ...data});
  });
  socket.on("disconnect", function() {
    io.emit("user-disconnected",socket.id)
  });
});

server.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});