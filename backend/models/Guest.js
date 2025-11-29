const mongoose = require('mongoose');

const guestSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String },
    phone: { type: String },
    idNumber: { type: String }, 
    vipStatus: {
      type: String,
      enum: ['Standard', 'VIP'],
      default: 'Standard',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Guest', guestSchema);
