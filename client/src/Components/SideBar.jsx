import TopBar from "./SideBarComponents/TopBar";
import RoomInfoCard from "./SideBarComponents/RoomInfoCard";
import { Plus } from "lucide-react";

const SideBar = ({ onCreateRoom, activeRoom, setActiveRoom, rooms, userName }) => {

  const onClickRoom = (room) => {
    setActiveRoom(room);
  };

  return (
    <div className="flex flex-col h-full">
      <TopBar userName={userName} />

      <div className="flex-1 overflow-y-auto py-4">
        <h1 className="text-gray-400 tracking-widest text-xs px-4 mb-2">
          ROOMS
        </h1>

        {rooms.length === 0 ? (
          <p className="text-gray-600 text-xs px-4">No rooms joined yet</p>
        ) : (
          rooms.map((item) => (
            <RoomInfoCard
              key={item.name}
              {...item}
              onClickRoom={onClickRoom}
              activeRoom={activeRoom}
            />
          ))
        )}
      </div>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={onCreateRoom}
          className="flex gap-2 items-center w-full px-3 py-2 text-gray-400 border border-dashed border-gray-600 rounded-lg hover:border-gray-400 hover:text-gray-200 transition-all"
        >
          <Plus size={16} />
          <span className="text-sm">Create room</span>
        </button>
      </div>
    </div>
  );
};
export default SideBar;