import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  supervisorName: { type: String }, // Storing name directly for easier search
  status: { 
    type: String, 
    enum: ['proposal', 'in-progress', 'under review', 'completed'] 
  },
  stage: { 
    type: String, 
    enum: ['proposal', 'midterm', 'final'] 
  },
  studentId: { type: String },
  department: { type: String },
  tags: [String], // Array of technologies (e.g. ["React", "AI"])
  grade: { type: Number },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Project', projectSchema);