import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [roomId, setRoomId] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [totalAmount, setTotalAmount] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsRes, bookingsRes] = await Promise.all([
          axiosClient.get('/rooms'),
          axiosClient.get('/bookings'),
        ]);

        setRooms(roomsRes.data);
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load bookings/rooms');
      }
    };

    fetchData();
  }, []);

  const handleAddBooking = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/bookings', {
        roomId,
        guestName,
        guestEmail,
        guestPhone,
        checkInDate,
        checkOutDate,
        totalAmount: Number(totalAmount),
      });

      setBookings((prev) => [res.data, ...prev]);

      setRoomId('');
      setGuestName('');
      setGuestEmail('');
      setGuestPhone('');
      setCheckInDate('');
      setCheckOutDate('');
      setTotalAmount('');

      toast.success('Booking created successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to add booking');
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2 className="card-title">Bookings</h2>
        <p className="card-subtitle">
          Create bookings by assigning rooms to guests with stay dates.
        </p>

        <form className="form" onSubmit={handleAddBooking}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Room</label>
              <select
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                required
              >
                <option value="">Select room</option>
                {rooms.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.roomNumber} ({r.type})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Guest Name</label>
              <input
                placeholder="Guest full name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Guest Email</label>
              <input
                placeholder="guest@example.com"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Guest Phone</label>
              <input
                placeholder="phone number"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Check-in date</label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Check-out date</label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Total amount (₹)</label>
              <input
                type="number"
                min="0"
                placeholder="e.g. 6500"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Booking
          </button>
        </form>
      </div>

      <div className="card">
        <div className="table-card-header">
          <div>
            <div className="table-card-title">Booking list</div>
            <div className="table-card-subtitle">
              Total bookings: {bookings.length}
            </div>
          </div>
        </div>

        {bookings.length === 0 ? (
          <p className="text-muted">
            No bookings yet. Add a booking using the form above.
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Room</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Total (₹)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td>{b.guestName}</td>
                    <td>{b.room?.roomNumber}</td>
                    <td>{b.checkInDate?.slice(0, 10)}</td>
                    <td>{b.checkOutDate?.slice(0, 10)}</td>
                    <td>{b.totalAmount}</td>
                    <td>
                      <span className="badge badge-success">
                        {b.status || 'booked'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
