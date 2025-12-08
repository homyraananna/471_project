import express from "express";
import User from "../models/User.js"; // Note the .js extension

const router = express.Router();

// Route for Faculty to update their profile
router.put('/update-availability/:id', async (req, res) => {
  const { supervisionCapacity, availabilitySlots } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { supervisionCapacity, availabilitySlots },
      { new: true }
    );
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;