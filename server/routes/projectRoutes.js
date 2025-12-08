import express from "express";
import Project from "../models/Project.js";
import SavedSearch from "../models/SavedSearch.js";

const router = express.Router();

// 1. SEARCH Projects
router.get('/search', async (req, res) => {
  try {
    const { title, supervisor, status, tech, minGrade } = req.query;
    
    // Build the Database Query dynamically
    let query = {};

    // Partial text match (Case insensitive)
    if (title) query.title = { $regex: title, $options: 'i' };
    if (supervisor) query.supervisorName = { $regex: supervisor, $options: 'i' };
    
    // Exact match
    if (status) query.status = status;
    
    // Array match (Is this tech in the tags?)
    if (tech) query.tags = { $in: [tech] };

    // Range match (Grade greater than or equal to X)
    if (minGrade) query.grade = { $gte: Number(minGrade) };

    const projects = await Project.find(query);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. SAVE a Search
router.post('/save-search', async (req, res) => {
  try {
    const newSearch = await SavedSearch.create(req.body);
    res.json(newSearch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. GET Saved Searches
router.get('/saved-searches', async (req, res) => {
  const searches = await SavedSearch.find();
  res.json(searches);
});

export default router;