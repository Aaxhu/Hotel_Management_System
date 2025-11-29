const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const auth = require('../middleware/authMiddleware');

const router = express.Router();


router.post('/', auth(), async (req, res) => {
  try {
    const {
      roomId,
      guestName,
      guestEmail,
      guestPhone,
      checkInDate,
      checkOutDate,
      totalAmount,
    } = req.body;

    
    if (!roomId || !guestName || !checkInDate || !checkOutDate || totalAmount == null) {
      return res.status(400).json({
        message: 'roomId, guestName, checkInDate, checkOutDate, and totalAmount are required',
      });
    }

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    const booking = await Booking.create({
      guestName,
      guestEmail,
      guestPhone,
      room: roomId,
      checkInDate,
      checkOutDate,
      totalAmount: Number(totalAmount), 
      
    });

    
    return res.status(201).json(booking);
  } catch (err) {
    console.error('Create booking error:', err);
    return res.status(400).json({ message: 'Error creating booking' });
  }
});


router.get('/', auth(), async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('room')
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (err) {
    console.error('Get bookings error:', err);
    return res.status(500).json({ message: 'Error fetching bookings' });
  }
});

module.exports = router;
