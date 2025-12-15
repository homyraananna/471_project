import express from 'express';
import cors from 'cors';

// Import your routes
import projectRoutes from './routes/projectRoutes.js'; // The NEW mock version above
import facultyRoutes from './routes/facultyRoutes.js'; // Your EXISTING file (handles Availability)
import messageRoutes from './routes/messageRoutes.js'; // The file I gave you previously

const app = express();
const PORT = 1532; 

app.use(express.json());
app.use(cors());

// --- ROUTES ---

// 1. Project Search Module
app.use('/api/projects', projectRoutes);

// 2. Availability Module (Handled inside facultyRoutes)
// This will allow: PUT http://localhost:1532/api/faculty/availability
app.use('/api/faculty', facultyRoutes); 

// 3. Messaging Module
app.use('/api/messages', messageRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`- Project Search: http://localhost:${PORT}/api/projects/search`);
  console.log(`- Availability:   http://localhost:${PORT}/api/faculty/all`);
  console.log(`- Messaging:      http://localhost:${PORT}/api/messages`);
});