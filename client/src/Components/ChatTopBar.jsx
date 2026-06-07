
const ChatTopBar = ({roomName="general"}) => {
  return (
    <div className='border-b border-gray-700 p-4 flex flex-col gap-2'>
        <p className='font-bold text-xl'># {roomName}</p>
    </div>
  )
}

export default ChatTopBar