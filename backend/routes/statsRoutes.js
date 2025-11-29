const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const auth = require('../middleware/authMiddleware');

const router = express.Router();


router.get('/overview', auth(), async (req, res) => {
  try {
    const [totalRooms, totalBookings] = await Promise.all([
      Room.countDocuments(),
      Booking.countDocuments(),
    ]);

    
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

    const todaysCheckins = await Booking.countDocuments({
      checkInDate: { $gte: startOfDay, $lt: endOfDay },
    });

    res.json({
      totalRooms,
      totalBookings,
      todaysCheckins,
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ message: 'Error fetching stats' });
  }
});

module.exports = router;
