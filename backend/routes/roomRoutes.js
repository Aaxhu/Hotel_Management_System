const express = require('express');
const Room = require('../models/Room');
const auth = require('../middleware/authMiddleware');

const router = express.Router();


router.post('/', auth(), async (req, res) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json(room);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.get('/', auth(), async (req, res) => {
  try {
    const rooms = await Room.find().sort({ roomNumber: 1 });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
