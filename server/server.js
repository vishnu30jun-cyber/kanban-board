import http from "http";
import app from "./app.js";
import { Server } from "socket.io";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import socketHandler from "./sockets/socket.js";

dotenv.config();
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

socketHandler(io);
const port = process.env.PORT
server.listen(port, () => {
  console.log("Server running on port 5000");
});
