import React, { useState } from 'react';
import { Plus, LogIn, AlertCircle } from 'lucide-react';
import apiService from '../services/api.js';

const Homepage = ({ onJoinRoom }) => {
  const [createRoomId, setCreateRoomId] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [joinRoomId, setJoinRoomId] = useState('');
  const [joinPassword, setJoinPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (!createRoomId.trim() || !createPassword.trim()) {
      setError("Please enter a room ID and password.");
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await apiService.createRoom(createRoomId.trim().toUpperCase(), createPassword.trim());
      
      onJoinRoom({
        roomId: response.roomId,
        password: createPassword.trim(),
        isCreator: true, // Mark this user as the host
      });
      
    } catch (err) {
      setError(err.message || 'Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinExistingRoom = async (e) => {
    e.preventDefault();
    if (!joinRoomId.trim() || !joinPassword.trim()) {
      setError("Please enter a room ID and password.");
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      await apiService.joinRoom(joinRoomId.trim().toUpperCase(), joinPassword.trim());
      
      onJoinRoom({
        roomId: joinRoomId.trim().toUpperCase(),
        password: joinPassword.trim(),
        isCreator: false, // Mark this user as a guest
      });
      
    } catch (err) {
      setError(err.message || 'Failed to join room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-900 text-white">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
          CodeCollab
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl">
          Real-time collaborative coding with AI assistance, voice chat, and seamless team synchronization
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center">
          <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
          <span className="text-red-400">{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl w-full">
        {/* Create Room Card */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
          <div className="flex items-center mb-6">
            <div className="bg-purple-500/20 p-3 rounded-xl mr-4">
              <Plus className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl font-semibold text-white">Create Room</h2>
          </div>
          
          <p className="text-gray-400 mb-8">
            Create a new collaborative coding session with a custom room ID and password.
          </p>
          <form onSubmit={handleCreateRoom} className="space-y-6">
            <div>
              <label htmlFor="createRoomId" className="block text-sm font-medium text-gray-300 mb-2">
                Room ID
              </label>
              <input
                type="text"
                id="createRoomId"
                value={createRoomId}
                onChange={(e) => setCreateRoomId(e.target.value)}
                placeholder="e.g., TEAMUP1"
                className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors font-mono"
                required
              />
            </div>
            <div>
              <label htmlFor="createPassword" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                id="createPassword"
                value={createPassword}
                onChange={(e) => setCreatePassword(e.target.value)}
                placeholder="Enter a secure password"
                className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors font-mono"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:transform-none disabled:shadow-none"
            >
              {loading ? 'Creating Room...' : 'Create & Join Room'}
            </button>
          </form>
        </div>

        {/* Join Room Card */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
          <div className="flex items-center mb-6">
            <div className="bg-blue-500/20 p-3 rounded-xl mr-4">
              <LogIn className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-2xl font-semibold text-white">Join Room</h2>
          </div>
          
          <p className="text-gray-400 mb-8">
            Enter an existing room ID and password to join a collaborative session.
          </p>
          <form onSubmit={handleJoinExistingRoom} className="space-y-6">
            <div>
              <label htmlFor="joinRoomId" className="block text-sm font-medium text-gray-300 mb-2">
                Room ID
              </label>
              <input
                type="text"
                id="joinRoomId"
                value={joinRoomId}
                onChange={(e) => setJoinRoomId(e.target.value)}
                placeholder="e.g., TEAMUP1"
                className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors font-mono"
                required
              />
            </div>
            
            <div>
              <label htmlFor="joinPassword" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                id="joinPassword"
                value={joinPassword}
                onChange={(e) => setJoinPassword(e.target.value)}
                placeholder="Enter room password"
                className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors font-mono"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 disabled:transform-none disabled:shadow-none"
            >
              {loading ? 'Joining Room...' : 'Join Room'}
            </button>
          </form>
        </div>
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-xl font-semibold text-gray-300 mb-4">Features</h3>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <span className="bg-gray-800/50 px-4 py-2 rounded-full">Real-time Collaboration</span>
          <span className="bg-gray-800/50 px-4 py-2 rounded-full">AI Code Analysis</span>
          <span className="bg-gray-800/50 px-4 py-2 rounded-full">Voice & Video Chat</span>
          <span className="bg-gray-800/50 px-4 py-2 rounded-full">Multi-language Support</span>
          <span className="bg-gray-800/50 px-4 py-2 rounded-full">Live Cursors</span>
        </div>
      </div>
    </div>
  );
};

export default Homepage;