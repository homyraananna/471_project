import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import facultyRoutes from "./routes/facultyRoutes.js";
import projectRoutes from "./routes/projectRoutes.js"; // <--- NEW IMPORT
import path from "path";
import { fileURLToPath } from "url";
import User from "./models/User.js";
import Project from "./models/Project.js"; // <--- NEW IMPORT

// Path setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/faculty", facultyRoutes);
app.use("/api/projects", projectRoutes); // <--- NEW ROUTE

const startServer = async () => {
    await connectDB();

    // --- AUTO-CREATE DUMMY PROJECTS (So you can test search) ---
    const count = await Project.countDocuments();
    if (count === 0) {
        await Project.create([
            { title: "AI Traffic System", supervisorName: "Dr. Rahman", status: "in-progress", tags: ["AI", "Python"], grade: 3.5 },
            { title: "Library Management", supervisorName: "Homyra Ananna", status: "completed", tags: ["React", "Node"], grade: 4.0 },
            { title: "Blockchain Voting", supervisorName: "Dr. Rahman", status: "proposal", tags: ["Blockchain"], grade: 0 },
        ]);
        console.log("✅ DUMMY PROJECTS CREATED FOR SEARCH MODULE");
    }
    // -----------------------------------------------------------

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();