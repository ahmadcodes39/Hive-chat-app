import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { Server } from "socket.io";
import http from "http";
import { registerSocketEvents } from "./controllers/socketControllers.js";
dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app); // connecting http server to the express app
const io = new Server(server, { // connectig socket io with server
  cors: { origin: "http://localhost:5173" },
});

registerSocketEvents(io)

const port = process.env.PORT || 3000;
server.listen(port,() => {
  console.log(`Server running on port ${port}`);
});

