require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const statsRoutes = require('./routes/statsRoutes');
const guestRoutes = require('./routes/guestRoutes');

const app = express();

// connect to MongoDB Atlas
connectDB();

// CORS: allow local dev + deployed frontend
const allowedOrigins = [
  'http://localhost:5173',
  'https://hotel-management-system-cyan-nine.vercel.app',
];

app.use(
  cors({
    origin: allowedOrigins,
  })
);

// Parse JSON bodies
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/guests', guestRoutes);

app.get('/', (req, res) => {
  res.send('Hotel Management API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
