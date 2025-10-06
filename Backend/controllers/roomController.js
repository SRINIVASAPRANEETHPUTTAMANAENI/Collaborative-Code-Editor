import Room from '../models/Room.js';
import bcrypt from 'bcryptjs';

// Central map to store debounce timers for each room
const roomUpdateTimers = new Map();
const DEBOUNCE_DELAY_MS = 4000; // CHANGED to 4 seconds

const saveRoomStateToDB = async (roomId, code, language) => {
    try {
        await Room.updateOne(
            { roomId: roomId.toUpperCase() },
            { $set: { code: code, language: language } }
        );
    } catch (err) {
        console.error(`Error saving room state for ${roomId}:`, err);
    }
};

export const updateRoomState = (roomId, code, language) => {
    // 1. Clear any existing timer for this room
    if (roomUpdateTimers.has(roomId)) {
        clearTimeout(roomUpdateTimers.get(roomId));
    }

    // 2. Set a new timer
    const newTimer = setTimeout(() => {
        saveRoomStateToDB(roomId, code, language);
        roomUpdateTimers.delete(roomId); // Clean up map after saving
    }, DEBOUNCE_DELAY_MS);

    // 3. Store the new timer ID
    roomUpdateTimers.set(roomId, newTimer);
};


export const createRoom = async (req, res) => {
  const { roomId, password } = req.body;

  try {
    const existingRoom = await Room.findOne({ roomId: roomId.toUpperCase() });
    if (existingRoom) {
      return res.status(409).json({ error: 'Room ID already exists. Please choose another.' });
    }

    const room = new Room({ roomId: roomId.toUpperCase(), password });
    await room.save();

    res.status(201).json({ 
      roomId,
      message: "Room valid for 30 minutes. Share credentials to collaborate!" 
    });

  } catch (err) {
    console.error('Create room error:', err);
    res.status(500).json({ error: 'Failed to create room' });
  }
};

export const getRoomState = async (req, res) => {
  const { roomId } = req.params;

  try {
    const room = await Room.findOne({ roomId: roomId.toUpperCase() });
    if (!room) {
      return res.status(404).json({ error: 'Room not found.' });
    }

    res.status(200).json({
      code: room.code,
      language: room.language
    });
  } catch (err) {
    console.error('Get room state error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const joinRoom = async (req, res) => {
  const { roomId, password } = req.body;

  try {
    const room = await Room.findOne({ roomId: roomId.toUpperCase() });

    if (!room) {
      return res.status(404).json({ error: 'Invalid room ID or password. Room may have expired.' });
    }

    const isMatch = await bcrypt.compare(password, room.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid room ID or password.' });
    }

    res.status(200).json({ roomId: room.roomId, message: "Successfully joined room!" });

  } catch (err) {
    console.error('Join room error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};