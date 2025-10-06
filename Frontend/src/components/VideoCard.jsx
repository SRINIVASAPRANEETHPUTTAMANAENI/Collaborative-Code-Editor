import React, { useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import { Video, Mic, MicOff, VideoOff } from 'lucide-react';

const VideoCard = ({ stream, isLocal, peerId, username, isMuted, isVideoOff }) => {
  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <Draggable handle=".handle">
      <div className={`
        fixed z-50 overflow-hidden rounded-xl shadow-2xl transition-all duration-300
        ${isLocal ? 'bottom-24 right-6 w-56 h-40 border-4 border-purple-500' : 'bottom-6 left-6 w-80 h-60 border border-gray-700'}
      `}>
        <div className="handle absolute inset-0 cursor-move"></div>
        <video
          ref={videoRef}
          autoPlay
          muted={isLocal} // Mute local audio to prevent echo
          className={`w-full h-full object-cover ${isLocal ? 'transform scale-x-[-1]' : ''}`}
        />
        
        <div className="absolute top-0 left-0 right-0 p-2 bg-black/50 text-white flex justify-between items-center text-xs">
          <span>{isLocal ? 'You (Host)' : username || 'Guest'}</span>
          <div className="flex space-x-1">
            {isMuted ? <MicOff className="w-3 h-3 text-red-400" /> : <Mic className="w-3 h-3 text-green-400" />}
            {isVideoOff ? <VideoOff className="w-3 h-3 text-gray-400" /> : <Video className="w-3 h-3 text-blue-400" />}
          </div>
        </div>
        {isVideoOff && (
          <div className="absolute inset-0 bg-gray-900/80 flex items-center justify-center">
            <VideoOff className="w-10 h-10 text-gray-500" />
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default VideoCard;