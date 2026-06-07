const MessageList = ({ messages, currentUserName }) => {
  return (
    <div className="flex flex-col gap-3 p-10">
      {messages.map((msg, index) => (
        msg.type === "system" ? (
          <div key={index} className="flex justify-center">
            <span className="text-xs text-white bg-black px-3 py-1 rounded-full">
              {msg.text}
            </span>
          </div>
        ) : (
          <div
            key={index}
            className={`flex flex-col gap-1 ${msg.userName === currentUserName ? "items-end" : "items-start"}`}
          >
            <span className="text-xs text-gray-400">{msg.userName}</span>
            <div className={`px-4 py-2 rounded-2xl text-sm max-w-xs
              ${msg.userName === currentUserName
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-gray-700 text-white rounded-bl-none"
              }`}>
              {msg.text}
            </div>
            <span className="text-xs text-gray-500">
              {new Date(msg.createdAt).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
              })}
            </span>
          </div>
        )
      ))}
    </div>
  );
};

export default MessageList;