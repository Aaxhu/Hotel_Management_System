const express = require('express');
const Guest = require('../models/Guest');
const auth = require('../middleware/authMiddleware');

const router = express.Router();


router.post('/', auth(), async (req, res) => {
  try {
    const { firstName, lastName, email, phone, idNumber, vipStatus } = req.body;

    if (!firstName) {
      return res.status(400).json({ message: 'First name is required' });
    }

    const guest = await Guest.create({
      firstName,
      lastName,
      email,
      phone,
      idNumber,
      vipStatus: vipStatus || 'Standard',
    });

    res.status(201).json(guest);
  } catch (err) {
    console.error('Create guest error:', err);
    res.status(500).json({ message: 'Error creating guest' });
  }
});


router.get('/', auth(), async (req, res) => {
  try {
    const guests = await Guest.find().sort({ createdAt: -1 });
    res.json(guests);
  } catch (err) {
    console.error('Get guests error:', err);
    res.status(500).json({ message: 'Error fetching guests' });
  }
});

module.exports = router;
