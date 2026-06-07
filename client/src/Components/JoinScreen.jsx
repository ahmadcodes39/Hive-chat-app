import { useState } from "react";

const JoinScreen = ({ onClose, onRoomJoin }) => {
  const [room, setRoom] = useState("");
  const [userName, setUserName] = useState("");
  const handleJoinClick = () => {
    const nextUserName = userName.trim();
    const nextRoom = room.trim();

    if (!nextUserName || !nextRoom) return;

    onRoomJoin?.(nextUserName, nextRoom);
    onClose();
  };
  return (
    // Overlay — dark background behind modal
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-all">
      {/* Modal box */}
      <div className="bg-gray-800 p-6 rounded-xl w-96 flex flex-col gap-4">
        <h1 className="text-xl text-white font-bold text-center">
          Join a Room
        </h1>

        <div className="flex flex-col gap-1">
          <label className="text-gray-400 text-sm">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            name="username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="bg-gray-700 text-white rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-gray-400 text-sm">Room Name</label>
          <input
            type="text"
            placeholder="Enter room name"
            name="room"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="bg-gray-700 text-white rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-3 mt-2">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg border border-gray-600 text-gray-400 hover:bg-gray-700 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleJoinClick}
            className="hover:cursor-pointer flex-1 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
};

export default JoinScreen;
