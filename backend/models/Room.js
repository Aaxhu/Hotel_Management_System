const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, enum: ['single', 'double', 'deluxe', 'suite'], required: true },
  pricePerNight: { type: Number, required: true },
  floor: Number,
  status: { 
    type: String, 
    enum: ['available', 'occupied', 'maintenance'], 
    default: 'available' 
  },
  description: String
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
