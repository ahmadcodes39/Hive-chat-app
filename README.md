# Hive Chat App

Hive is a real-time chat application built with React, Vite, Socket.IO, Express, and MongoDB. Users can join chat rooms, send messages, view room history, and see system messages when users join or leave.

## Features

- Real-time messaging with Socket.IO
- Join rooms from a modal form
- Room list in the sidebar
- Persistent chat history stored in MongoDB
- System messages for room join and leave events
- Current room and username preserved in `localStorage`
- Auto-scrolling chat window

## Tech Stack

- Frontend: React 19, Vite, Tailwind CSS, Socket.IO Client
- Backend: Node.js, Express, Socket.IO, Mongoose, MongoDB

## Project Structure

```text
Hive chat app/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── socket.js
│   │   └── Components/
│   │       ├── ChatWindow.jsx
│   │       ├── ChatTopBar.jsx
│   │       ├── JoinScreen.jsx
│   │       ├── Layout.jsx
│   │       ├── MessageInput.jsx
│   │       ├── MessageList.jsx
│   │       ├── SideBar.jsx
│   │       └── SideBarComponents/
│   │           ├── RoomInfoCard.jsx
│   │           └── TopBar.jsx
│   └── package.json
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── socketControllers.js
│   ├── models/
│   │   └── message.js
│   ├── index.js
│   └── package.json
└── README.md
```

## How It Works

### Frontend

- `App.jsx` keeps track of the active room, username, and room list.
- `JoinScreen.jsx` collects the username and room name before joining.
- `ChatWindow.jsx` listens for `history`, `chat`, and `system` socket events.
- `MessageList.jsx` renders normal chat messages and centered system notices.
- `MessageInput.jsx` sends new chat messages to the current room.

### Backend

- `index.js` starts the Express server and attaches Socket.IO.
- `socketControllers.js` handles:
  - `joinRoom` events
  - `chat` events
  - `disconnect` events
- `message.js` stores each message with room name, username, sender id, text, and timestamp.

## Setup

### Prerequisites

- Node.js installed
- MongoDB connection string

### 1. Install dependencies

Install the frontend dependencies:

```bash
cd client
npm install
```

Install the backend dependencies:

```bash
cd server
npm install
```

### 2. Configure the backend environment

Create a `.env` file inside the `server` folder with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

### 3. Run the backend

```bash
cd server
npm run dev
```

The server runs on `http://localhost:3000` by default.

### 4. Run the frontend

Open a new terminal:

```bash
cd client
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Notes

- Chat history is stored in MongoDB, not just in memory.
- Room membership is handled by Socket.IO rooms.
- Room names and the active room are currently stored in the browser using `localStorage` so the UI survives refreshes.


## Scripts

### Client

- `npm run dev` - start Vite dev server
- `npm run build` - build for production
- `npm run lint` - run ESLint

### Server

- `npm run dev` - start the backend with nodemon
- `npm start` - start the backend with Node.js
