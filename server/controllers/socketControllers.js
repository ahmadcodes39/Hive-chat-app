import { Message } from "../models/message.js";

export const registerSocketEvents = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected ", socket.id);
    // join room
    socket.on("joinRoom", async ({ userName, room }) => {
      ((socket.userName = userName), (socket.room = room));
      socket.join(room);

      // get message for this room
      const history = await Message.find({ room })
        .sort({ createdAt: 1 })
        .limit(50);

      socket.emit("history", history);
      // tell others who join the room
      socket.to(room).emit("system", {
        text: `${socket.userName} joined the room`,
      });
      console.log(`${socket.userName} joined the room`);
    });

    // chat message
    socket.on("chat", async ({ text, room }) => {
      // 1 - save to the db
      const message = await Message.create({
        room,
        text,
        userName: socket.userName,
        senderId: socket.id,
      });
      // 2- broadcast to all
      io.to(room).emit("chat", {
        text: message.text,
        userName: message.userName,
        id: socket.id,
        senderId: message.senderId,
        createdAt: message.createdAt,
      });
    });

    // disconnect
    socket.on("disconnect", () => {
      socket.to(socket.room).emit("system", {
        text: `${socket.userName} left the room`,
      });
      console.log("user disconnected ", socket.id);
    });
  });
};
