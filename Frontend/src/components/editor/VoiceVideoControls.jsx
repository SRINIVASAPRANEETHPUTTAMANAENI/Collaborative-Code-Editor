import React, { useState } from 'react';
import { Mic, MicOff, Video, VideoOff, Phone, PhoneOff } from 'lucide-react';

const VoiceVideoControls = ({
  onStartCall,
  onEndCall,
  isCallActive,
  isHost,
}) => {
  const [isMicOn, setIsMicOn] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);

  const toggleMic = () => {
    const newState = !isMicOn;
    setIsMicOn(newState);
    // TODO: Implement WebRTC microphone toggle logic
  };

  const toggleCamera = () => {
    const newState = !isCameraOn;
    setIsCameraOn(newState);
    // TODO: Implement WebRTC camera toggle logic
  };

  const handleCallToggle = () => {
    if (isCallActive) {
      onEndCall();
      setIsMicOn(false);
      setIsCameraOn(false);
    } else if (isHost) {
      onStartCall();
      setIsMicOn(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-30">
      <div className="flex items-center space-x-3 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-3">
        {/* Call Status Indicator */}
        {isCallActive && (
          <div className="flex items-center space-x-2 text-green-400 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>Connected</span>
          </div>
        )}

        {/* Microphone Toggle (Only visible and usable when call is active) */}
        {isCallActive && (
          <button
            onClick={toggleMic}
            className={`p-3 rounded-xl transition-all duration-200 ${
              isMicOn
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-400'
            }`}
            title={isMicOn ? 'Mute microphone' : 'Unmute microphone'}
          >
            {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>
        )}

        {/* Camera Toggle (Only visible and usable when call is active) */}
        {isCallActive && (
          <button
            onClick={toggleCamera}
            className={`p-3 rounded-xl transition-all duration-200 ${
              isCameraOn
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-400'
            }`}
            title={isCameraOn ? 'Turn off camera' : 'Turn on camera'}
          >
            {isCameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>
        )}

        {/* Call Toggle Button */}
        <button
          onClick={handleCallToggle}
          disabled={!isHost && !isCallActive} // Disabled for Guests UNLESS the call is already active (to accept/join)
          className={`p-3 rounded-xl transition-all duration-200 ${
            isCallActive
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : isHost 
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
          title={
            isCallActive 
              ? 'End call' 
              : isHost 
                ? 'Start call' 
                : 'Only the host can start a call'
          }
        >
          {isCallActive ? <PhoneOff className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default VoiceVideoControls;