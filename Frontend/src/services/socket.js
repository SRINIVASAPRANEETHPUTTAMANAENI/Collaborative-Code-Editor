import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.roomId = null;
  }

  connect(roomId, username = 'Anonymous') {
    this.roomId = roomId;
    this.socket = io('http://localhost:5000', {
      query: {
        roomId,
        username,
      },
    });

    this.socket.on('connect', () => {
      console.log('Connected to server');
      this.socket.emit('join-room', { roomId, username });
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.roomId = null;
    }
  }

  // --- Code & Chat Synchronization Methods ---

  sendCodeChange(code, language) {
    if (this.socket) {
      this.socket.emit('code-change', {
        roomId: this.roomId,
        code,
        language,
      });
    }
  }

  onCodeChange(callback) {
    if (this.socket) {
      this.socket.on('code-change', callback);
    }
  }

  onUserEvent(callback) {
    if (this.socket) {
      this.socket.on('user-joined', callback);
      this.socket.on('user-left', callback);
    }
  }

  onMessage(callback) {
    if (this.socket) {
      this.socket.on('chat-message', callback);
    }
  }

  // --- WebRTC Signaling Methods ---

  sendCallOffer(data) {
    if (this.socket) {
      this.socket.emit('call-offer', data);
    }
  }
  
  onCallOffer(callback) {
    if (this.socket) {
      this.socket.on('call-offer', callback);
    }
  }
  
  sendCallAnswer(data) {
    if (this.socket) {
      this.socket.emit('call-answer', data);
    }
  }
  
  onCallAnswer(callback) {
    if (this.socket) {
      this.socket.on('call-answer', callback);
    }
  }
  
  sendIceCandidate(data) {
    if (this.socket) {
      this.socket.emit('ice-candidate', data);
    }
  }

  onIceCandidate(callback) {
    if (this.socket) {
      this.socket.on('ice-candidate', callback);
    }
  }
  
  sendCallEnd(data) {
    if (this.socket) {
      this.socket.emit('call-end', data);
    }
  }
  
  onCallEnd(callback) {
    if (this.socket) {
      this.socket.on('call-end', callback);
    }
  }
}

export default new SocketService();