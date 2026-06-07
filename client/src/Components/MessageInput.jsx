import { useState } from "react";
import { Send } from "lucide-react";
import socket from "../socket";

const MessageInput = ({ activeRoom }) => {
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim() || !activeRoom) return;

    socket.emit("chat", { text, room: activeRoom });
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="flex gap-2 items-center p-4 border-t border-gray-700">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={`Message #${activeRoom || "general"}...`}
        className="bg-gray-700 flex-1 text-white rounded-lg px-4 py-3 outline-none focus:ring-1 focus:ring-blue-500 text-sm"
      />
      <button
        onClick={sendMessage}
        className="bg-blue-600 hover:bg-blue-700 transition-all p-3 rounded-lg flex items-center justify-center"
      >
        <Send size={20} className="text-white" />
      </button>
    </div>
  );
};

export default MessageInput;