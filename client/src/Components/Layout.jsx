import SideBar from "./SideBar";

const Layout = ({ children, onCreateRoom, activeRoom, setActiveRoom, rooms, userName }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      <div className="border-r border-gray-700 w-64 flex flex-col">
        <SideBar
          onCreateRoom={onCreateRoom}
          activeRoom={activeRoom}
          setActiveRoom={setActiveRoom}
          rooms={rooms}
          userName={userName}
        />
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
};
export default Layout;