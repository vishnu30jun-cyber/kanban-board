import { useEffect } from "react";
import { io, Socket } from "socket.io-client";

let socket: Socket;

export default function useSocket(onUpdate: () => void) {
  useEffect(() => {
    socket = io("http://localhost:5000");

    socket.on("taskUpdated", onUpdate);

    return () => {
      socket.disconnect();
    };
  }, [onUpdate]);

  return socket;
}
