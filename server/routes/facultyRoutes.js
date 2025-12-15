import express from 'express';
const router = express.Router();

let mockFacultyList = [
    {
        id: "23101532",
        name: "Homyra Ananna (Demo)",
        department: "CSE",
        availabilityStatus: "Available",
        supervisionCapacity: 5,
        currentLoad: 1,
        timeSlots: [{ date: "Monday", startTime: "10:00", endTime: "12:00" }]
    }
];

router.get('/all', (req, res) => {
    res.json(mockFacultyList);
});

router.put('/availability', (req, res) => {
    const { id, name, availabilityStatus, supervisionCapacity, timeSlots } = req.body;

    if (!id) return res.status(400).json({ message: "User ID is required" });

    const existingIndex = mockFacultyList.findIndex(user => user.id === id);

    const userData = {
        id,
        name: name || "Faculty Member",
        department: "CSE",
        availabilityStatus,
        supervisionCapacity: parseInt(supervisionCapacity) || 0,
        currentLoad: 0,
        timeSlots: timeSlots || []
    };

    if (existingIndex > -1) {
        mockFacultyList[existingIndex] = { ...mockFacultyList[existingIndex], ...userData };
        res.json({ message: "Profile Updated!", data: mockFacultyList[existingIndex] });
    } else {
        mockFacultyList.push(userData);
        res.json({ message: "New Profile Created!", data: userData });
    }
});

export default router;