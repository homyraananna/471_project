import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { 
    type: String, 
    enum: ['student', 'faculty', 'admin', 'supervisor'], 
    default: 'student' 
  },
  // Module 2: Availability Fields
  supervisionCapacity: { 
    type: Number, 
    default: 0 
  },
  availabilitySlots: [{
    day: { type: String },       
    startTime: { type: String }, 
    endTime: { type: String }    
  }]
}, { timestamps: true });

export default mongoose.model('User', userSchema);