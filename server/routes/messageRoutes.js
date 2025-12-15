import express from 'express';
const router = express.Router();

// Mock Data for Messages
let mockMessageDB = [
  {
    _id: "msg001",
    senderId: "stu123",
    senderName: "Yasir Mahbub",
    groupId: "proj_group_04",
    content: "Sir, I have uploaded the proposal.",
    timestamp: new Date(),
    isRead: false
  }
];

// GET: Get chat history
router.get('/', (req, res) => {
  const { groupId, userId } = req.query;
  let messages = mockMessageDB;

  if (groupId) {
    messages = messages.filter(m => m.groupId === groupId);
  } else if (userId) {
    messages = messages.filter(m => m.receiverId === userId || m.senderId === userId);
  }
  
  res.json({ success: true, data: messages });
});

// POST: Send a message
router.post('/', (req, res) => {
  const newMessage = {
    _id: `msg${Date.now()}`,
    timestamp: new Date(),
    isRead: false,
    ...req.body
  };
  mockMessageDB.push(newMessage);
  res.status(201).json({ success: true, data: newMessage });
});

export default router;