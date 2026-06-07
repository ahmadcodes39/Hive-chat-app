const RoomInfoCard = ({ name, members, onClickRoom, activeRoom }) => {
  const isActive = activeRoom === name;

  return (
    <div
      onClick={() => onClickRoom(name)}
      className={`flex gap-1 flex-col cursor-pointer px-4 py-2 border-l-4 transition-all rounded-xl
        ${isActive
          ? 'bg-blue-900 border-blue-500'
          : 'border-transparent hover:bg-gray-700'
        }`}
    >
      <p className={`font-bold ${isActive ? 'text-blue-300' : 'text-white'}`}>
        # {name}
      </p>
      <p className='text-sm text-gray-400'>{members} members</p>
    </div>
  );
};

export default RoomInfoCard;