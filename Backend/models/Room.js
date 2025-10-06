import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const roomSchema = new mongoose.Schema({
  roomId: { 
    type: String, 
    required: true, 
    unique: true,
    uppercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true 
  },
  code: {
    type: String,
    default: '// Welcome to CodeCollab!\n// Start coding here...\n\nconsole.log("Hello, World!");',
  },
  language: {
    type: String,
    default: 'javascript',
  },
  createdAt: { 
    type: Date, 
    default: Date.now,
    index: { expires: '30m' }
  },
  users: {
    type: [String],
    default: []
  }
});

roomSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

export default mongoose.model('Room', roomSchema);