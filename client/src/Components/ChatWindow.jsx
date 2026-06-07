import { useState, useEffect, useRef } from "react";
import socket from "../socket";
import ChatTopBar from "./ChatTopBar";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";

const ChatWindow = ({ activeRoom, currentUserName }) => {
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    const handleHistory = (history) => {
      setMessages(history);
    };

    const handleChat = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    const handleSystem = (data) => {
      setMessages((prev) => [
        ...prev,
        {
          type: "system",
          text: data.text,
          createdAt: data.createdAt || new Date().toISOString(),
        },
      ]);
    };

    socket.on("history", handleHistory);
    socket.on("chat", handleChat);
    socket.on("system", handleSystem);

    return () => {
      socket.off("history", handleHistory);
      socket.off("chat", handleChat);
      socket.off("system", handleSystem);
    };
  }, []);

  // Auto scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <ChatTopBar roomName={activeRoom || "general"} />

      <div className="flex-1 overflow-y-auto">
        <MessageList messages={messages} currentUserName={currentUserName} />
        <div ref={bottomRef} />
      </div>

      <MessageInput activeRoom={activeRoom} />
    </div>
  );
};

export default ChatWindow;