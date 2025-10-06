import React, { useState, useEffect, useRef } from 'react';
import TopBar from './editor/TopBar.jsx';
import CodeEditor from './editor/CodeEditor.jsx';
import RightPanel from './editor/RightPanel.jsx';
import VoiceVideoControls from './editor/VoiceVideoControls.jsx';
import VideoCard from './VideoCard.jsx';
import socketService from '../services/socket.js';
import apiService from '../services/api.js';

const Editor = ({ roomData, onLeaveRoom }) => {
  // --- Editor & Compiler State ---
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('// Welcome to CodeCollab!\n// Start coding here...\n\nconsole.log("Hello, World!");');
  const [input, setInput] = useState(''); // State for user input
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);

  // --- WebRTC State ---
  const [localStream, setLocalStream] = useState(null); 
  const [remoteStream, setRemoteStream] = useState(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const peerConnectionRef = useRef(null);
  const isHost = useRef(roomData.isCreator); 
  
  const lastCodeUpdateRef = useRef(null);

  // WebRTC Configuration
  const iceServers = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
    ],
  };

  // --- WebRTC Logic (Preserved) ---

  const createPeerConnection = async (stream) => {
    peerConnectionRef.current = new RTCPeerConnection(iceServers);

    peerConnectionRef.current.onicecandidate = (event) => {
      if (event.candidate) {
        socketService.sendIceCandidate({
          roomId: roomData.roomId,
          candidate: event.candidate,
        });
      }
    };

    peerConnectionRef.current.ontrack = (event) => {
      if (event.streams && event.streams[0]) {
        setRemoteStream(event.streams[0]);
        setIsCallActive(true);
      }
    };
    
    stream.getTracks().forEach(track => {
        peerConnectionRef.current.addTrack(track, stream);
    });
    
    return peerConnectionRef.current;
  };

  const startCall = async () => { /* ... */ };
  const endCall = () => { /* ... */ };


  // --- Compiler Logic (Private Output is maintained) ---

  const handleRunCode = async () => {
    // 1. Set running state for local user UI feedback
    setIsRunning(true);
    try {
      // 2. Call backend API (This is a private, non-broadcast REST call)
      const response = await apiService.runCode(code, language, input); 
      // 3. Update output state ONLY on the local client
      setOutput(response.output);
    } catch (err) {
      setOutput(err.message || 'Error: Could not run code.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleCodeChange = (newCode) => { setCode(newCode); };


  // --- Socket.IO & WebRTC Listener Setup ---
  useEffect(() => {
    if (roomData?.roomId) {
      socketService.connect(roomData.roomId, 'User');
      
      // WebRTC Listeners (Call Offer, Answer, ICE, EndCall)
      socketService.onCallOffer(async (data) => { /* ... */ });
      socketService.onCallAnswer(async (data) => { /* ... */ });
      socketService.onIceCandidate(async (data) => { /* ... */ });
      socketService.onCallEnd(() => { /* ... */ });

      // Core Sync Listeners
      socketService.onCodeChange((data) => {
        // This makes the code sync bi-directionally
        if (data.roomId === roomData.roomId && data.code !== code) {
          setCode(data.code);
          setLanguage(data.language);
        }
      });

      return () => {
        endCall();
        socketService.disconnect();
      };
    }
  }, [roomData?.roomId, isCallActive]);
  
  // Code Change Sender (This reads the state and sends it via socket)
  useEffect(() => {
    if (roomData?.roomId && lastCodeUpdateRef.current !== code) {
      lastCodeUpdateRef.current = code;
      socketService.sendCodeChange(code, language);
    }
  }, [code, language, roomData?.roomId]);
  

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* 1. TOP BAR */}
      <TopBar
        roomData={roomData}
        language={language}
        onLanguageChange={setLanguage}
        onRunCode={handleRunCode}
        onLeaveRoom={onLeaveRoom}
        isRunning={isRunning}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* 2. LEFT SECTION: CODE EDITOR + INPUT BOX */}
        <div className={`flex-1 transition-all duration-300 ${rightPanelOpen ? 'mr-80' : 'mr-0'} p-4`}>
          
          {/* Code Editor (2/3 height) */}
          <div className="h-2/3">
            <CodeEditor
              code={code}
              language={language}
              onChange={handleCodeChange}
            />
          </div>
          
          {/* Input Box (1/3 height) */}
          <div className="h-1/3 mt-4">
            <h3 className="text-white font-semibold mb-2">Input</h3>
            <textarea
              className="w-full h-full bg-gray-800 text-gray-300 p-2 rounded font-mono text-sm resize-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your input here..."
            />
          </div>
        </div>
        
        {/* 3. RIGHT SECTION: OUTPUT (Private to this user) */}
        <RightPanel
          isOpen={rightPanelOpen}
          onToggle={() => setRightPanelOpen(!rightPanelOpen)}
          output={output}
        />
      </div>
      
      {/* 4. VIDEO CALL CONTROLS */}
      <VoiceVideoControls 
        onStartCall={startCall} 
        onEndCall={endCall} 
        isCallActive={isCallActive}
        isHost={roomData.isCreator}
      />
      
      {/* 5. VIDEO CARDS (Movable UI) */}
      {localStream && <VideoCard stream={localStream} isLocal={true} username="You" />}
      {remoteStream && <VideoCard stream={remoteStream} isLocal={false} username="Guest" />}
    </div>
  );
};

export default Editor;