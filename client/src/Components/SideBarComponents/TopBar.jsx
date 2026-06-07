import { MessageSquareText } from "lucide-react";
const TopBar = ({ userName }) => {
  return (
    <div className="flex flex-col items-start border-b-gray-600 border-b gap-4 p-5">
      <span className="flex gap-2 items-center">
        <MessageSquareText />
        <p className="font-bold text-2xl">Hive</p>
      </span>
      <span className="flex gap-2 items-center">
        <p className="text-gray-300">{userName || "Guest"}</p>
        <span className="flex items-center gap-1 text-green-600 justify-center">
          <p className="bg-green-500 rounded-full w-2 h-2"></p> online
        </span>
      </span>
    </div>
  );
};

export default TopBar;
