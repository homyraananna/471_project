import express from "express";
const router = express.Router();

// --- MOCK DATA (For Offline Testing) ---
const mockProjects = [
    {
        _id: "p001",
        title: "AI Based Traffic System",
        supervisorName: "Unassigned", // Currently empty
        status: "proposal",
        tags: ["AI", "Python"],
        grade: 0,
        assignedHistory: [] // To track logs
    },
    {
        _id: "p002",
        title: "E-Commerce Platform",
        supervisorName: "Mr. Rahim",
        status: "completed",
        tags: ["React", "Node"],
        grade: 3.8,
        assignedHistory: []
    },
    {
        _id: "p003",
        title: "Library Management",
        supervisorName: "Dr. Ayesha",
        status: "proposal",
        tags: ["Java", "SQL"],
        grade: 0,
        assignedHistory: []
    }
];

const mockSavedSearches = [];

// 1. SEARCH Projects
router.get('/search', (req, res) => {
    try {
        const { title, supervisor, status, tech, minGrade } = req.query;
        
        let results = mockProjects.filter(p => {
            if (title && !p.title.toLowerCase().includes(title.toLowerCase())) return false;
            if (supervisor && !p.supervisorName.toLowerCase().includes(supervisor.toLowerCase())) return false;
            if (status && p.status !== status) return false;
            if (tech && !p.tags.some(t => t.toLowerCase() === tech.toLowerCase())) return false;
            if (minGrade && p.grade < Number(minGrade)) return false;
            return true;
        });

        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. SAVE a Search
router.post('/save-search', (req, res) => {
    const newSearch = { id: Date.now(), ...req.body };
    mockSavedSearches.push(newSearch);
    res.json(newSearch);
});

// 3. GET Saved Searches
router.get('/saved-searches', (req, res) => {
    res.json(mockSavedSearches);
});

// --- NEW SECTION FOR YOUR MISSING MODULE ---

// 4. ASSIGN SUPERVISOR (Admin Feature)
router.put('/assign', (req, res) => {
    const { projectId, supervisorName, adminId } = req.body;

    const projectIndex = mockProjects.findIndex(p => p._id === projectId);

    if (projectIndex === -1) {
        return res.status(404).json({ message: "Project not found" });
    }

    // Update the supervisor
    const previousSupervisor = mockProjects[projectIndex].supervisorName;
    mockProjects[projectIndex].supervisorName = supervisorName;
    
    // Log the assignment (Requirement: "system logs assignment changes")
    const logEntry = {
        assignedBy: adminId || "Admin",
        previousSupervisor: previousSupervisor,
        newSupervisor: supervisorName,
        timestamp: new Date()
    };
    
    // Initialize history array if it doesn't exist
    if (!mockProjects[projectIndex].assignedHistory) {
        mockProjects[projectIndex].assignedHistory = [];
    }
    mockProjects[projectIndex].assignedHistory.push(logEntry);

    res.json({ 
        message: "Supervisor Assigned Successfully", 
        data: mockProjects[projectIndex] 
    });
});

export default router;