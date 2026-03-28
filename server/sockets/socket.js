export default (io) => {
  io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("taskUpdated", (data) => {
      socket.broadcast.emit("taskUpdated", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};
