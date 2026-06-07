import { useEffect, useState } from "react";
import ChatWindow from "./Components/ChatWindow";
import Layout from "./Components/Layout";
import JoinScreen from "./Components/JoinScreen";
import socket from "./socket";

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeRoom, setActiveRoom] = useState(() => localStorage.getItem("hive:activeRoom") || null);
  const [userName, setUserName] = useState(() => localStorage.getItem("hive:userName") || "");
  const [rooms, setRooms] = useState(() => {
    const storedRooms = localStorage.getItem("hive:rooms");
    return storedRooms ? JSON.parse(storedRooms) : [];
  });

  useEffect(() => {
    localStorage.setItem("hive:rooms", JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    if (activeRoom) {
      localStorage.setItem("hive:activeRoom", activeRoom);
    } else {
      localStorage.removeItem("hive:activeRoom");
    }
  }, [activeRoom]);

  useEffect(() => {
    if (userName) {
      localStorage.setItem("hive:userName", userName);
    } else {
      localStorage.removeItem("hive:userName");
    }
  }, [userName]);

  useEffect(() => {
    if (!activeRoom || !userName) return;
    socket.emit("joinRoom", { userName, room: activeRoom });
  }, [activeRoom, userName]);

  const handleRoomJoin = (nextUserName, room) => {
    setUserName((currentUserName) => currentUserName || nextUserName);
    setRooms((prev) =>
      prev.some((item) => item.name === room) ? prev : [...prev, { name: room }]
    );
    setActiveRoom(room);
    setShowModal(false);
  };

  return (
    <>
      <Layout
        onCreateRoom={() => setShowModal(true)}
        activeRoom={activeRoom}
        setActiveRoom={setActiveRoom}
        rooms={rooms}
        userName={userName}
      >
        <ChatWindow
          key={activeRoom || "no-room"}
          activeRoom={activeRoom}
          currentUserName={userName}
        />
      </Layout>

      {showModal && (
        <JoinScreen
          onClose={() => setShowModal(false)}
          onRoomJoin={handleRoomJoin}
        />
      )}
    </>
  );
};

export default App;