import React, { useState } from 'react';
import Homepage from './components/Homepage.jsx';
import Editor from './components/Editor.jsx';
import './index.css';

function App() {
  const [mode, setMode] = useState('home');
  const [roomData, setRoomData] = useState(null);

  const handleJoinRoom = (data) => {
    setRoomData(data);
    setMode('editor');
  };

  const handleLeaveRoom = () => {
    setRoomData(null);
    setMode('home');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {mode === 'home' ? (
        <Homepage onJoinRoom={handleJoinRoom} />
      ) : (
        <Editor roomData={roomData} onLeaveRoom={handleLeaveRoom} />
      )}
    </div>
  );
}

export default App;