import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import roomRoutes from './routes/roomRoutes.js';
import compilerRoutes from './routes/compilerRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { connectDB } from './config/db.js';
import { config } from './config/config.js';
import { updateRoomState } from './controllers/roomController.js';

mongoose.set('debug', true);

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: config.frontendUrl,
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/rooms', roomRoutes);
app.use('/api/compiler', compilerRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req, res) => {
  res.send('Compiler Backend');
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-room', (data) => {
    const { roomId, username } = data;
    socket.join(roomId);
    console.log(`User ${username} joined room ${roomId}`);
    // Notify other users in the room
    socket.to(roomId).emit('user-joined', { roomId, username, userId: socket.id });
  });

  socket.on('code-change', (data) => {
    const { roomId, code, language } = data;
    socket.to(roomId).emit('code-change', { roomId, code, language });
    
    // FIX: The update is now debounced in the roomController
    updateRoomState(roomId, code, language); 
  });

  // --- WebRTC Signaling Events ---
  socket.on('call-offer', (data) => {
    // Forward the offer from the host to all other users in the room
    socket.to(data.roomId).emit('call-offer', data);
  });
  
  socket.on('call-answer', (data) => {
    // Forward the answer from the guest back to the host
    socket.to(data.roomId).emit('call-answer', data);
  });
  
  socket.on('ice-candidate', (data) => {
    // Forward ICE candidates to establish the connection
    socket.to(data.roomId).emit('ice-candidate', data);
  });
  
  socket.on('call-end', (data) => {
    // Notify all users in the room that the call has ended
    socket.to(data.roomId).emit('call-end', data);
  });
  // --- End WebRTC Signaling ---

  socket.on('cursor-position', (data) => {
    const { roomId, position } = data;
    socket.to(roomId).emit('cursor-position', { roomId, position, userId: socket.id });
  });

  socket.on('chat-message', (data) => {
    const { roomId, message } = data;
    io.to(roomId).emit('chat-message', { 
      roomId, 
      message, 
      userId: socket.id, 
      timestamp: Date.now() 
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(config.port, () => {
  console.log(`🚀 Server running on port ${config.port}`);
});