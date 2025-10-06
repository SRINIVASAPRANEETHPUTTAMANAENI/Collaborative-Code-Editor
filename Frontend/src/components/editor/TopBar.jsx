import React, { useState } from 'react';
import { Copy, Check, Play, LogOut, ChevronDown, Eye, EyeOff } from 'lucide-react';

const TopBar = ({
  roomData,
  language,
  onLanguageChange,
  onRunCode,
  onLeaveRoom,
  isRunning,
}) => {
  const [copiedField, setCopiedField] = useState(null);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [roomIdVisible, setRoomIdVisible] = useState(true);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const languages = [
    { value: 'javascript', label: 'JavaScript', extension: '.js' },
    { value: 'python', label: 'Python', extension: '.py' },
    { value: 'java', label: 'Java', extension: '.java' },
    { value: 'cpp', label: 'C++', extension: '.cpp' },
  ];

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };

  const currentLanguage = languages.find(lang => lang.value === language);

  return (
    <div className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
      {/* Left Side - Room Info */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <span className="text-gray-400">Room ID:</span>
          <div className="flex items-center space-x-2 bg-gray-900/50 px-3 py-1 rounded-lg">
            <span className="font-mono text-white">
              {roomIdVisible ? roomData.roomId : '••••••'}
            </span>
            <button
              onClick={() => setRoomIdVisible(!roomIdVisible)}
              className="text-gray-400 hover:text-white transition-colors"
              title={roomIdVisible ? 'Hide Room ID' : 'Show Room ID'}
            >
              {roomIdVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button
              onClick={() => copyToClipboard(roomData.roomId, 'roomId')}
              className="text-gray-400 hover:text-white transition-colors"
              title="Copy Room ID"
            >
              {copiedField === 'roomId' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-gray-400">Password:</span>
          <div className="flex items-center space-x-2 bg-gray-900/50 px-3 py-1 rounded-lg">
            <span className="font-mono text-white">
              {passwordVisible ? roomData.password : '••••••••'}
            </span>
            <button
              onClick={() => setPasswordVisible(!passwordVisible)}
              className="text-gray-400 hover:text-white transition-colors"
              title={passwordVisible ? 'Hide Password' : 'Show Password'}
            >
              {passwordVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button
              onClick={() => copyToClipboard(roomData.password, 'password')}
              className="text-gray-400 hover:text-white transition-colors"
              title="Copy Password"
            >
              {copiedField === 'password' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Center - Language Selector */}
      <div className="relative">
        <button
          onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
          className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
        >
          <span className="text-white">{currentLanguage?.label}</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        
        {languageDropdownOpen && (
          <div className="absolute top-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-10 min-w-full">
            {languages.map((lang) => (
              <button
                key={lang.value}
                onClick={() => {
                  onLanguageChange(lang.value);
                  setLanguageDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                  language === lang.value ? 'bg-gray-700 text-purple-400' : 'text-white'
                }`}
              >
                <span className="block">{lang.label}</span>
                <span className="text-xs text-gray-400">{lang.extension}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Side - Action Buttons */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onRunCode}
          disabled={isRunning}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Play className={`w-4 h-4 ${isRunning ? 'animate-spin' : ''}`} />
          <span>{isRunning ? 'Running...' : 'Run'}</span>
        </button>
        
        {/* Removed AI buttons */}

        <button
          onClick={onLeaveRoom}
          className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors ml-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Leave</span>
        </button>
      </div>
    </div>
  );
};

export default TopBar;