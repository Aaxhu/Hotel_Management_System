import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [roomNumber, setRoomNumber] = useState('');
  const [type, setType] = useState('single');
  const [pricePerNight, setPricePerNight] = useState('');

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axiosClient.get('/rooms');
        setRooms(res.data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load rooms');
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/rooms', {
        roomNumber,
        type,
        pricePerNight: Number(pricePerNight),
      });
      setRooms((prev) => [...prev, res.data]);
      setRoomNumber('');
      setType('single');
      setPricePerNight('');
      toast.success('Room added successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to add room');
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2 className="card-title">Rooms</h2>
        <p className="card-subtitle">
          Add and manage hotel rooms with type and nightly price.
        </p>

        <form className="form" onSubmit={handleAddRoom}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Room Number</label>
              <input
                placeholder="e.g. 101"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="single">Single</option>
                <option value="double">Double</option>
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suite</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Price per night (₹)</label>
              <input
                type="number"
                min="0"
                placeholder="e.g. 2500"
                value={pricePerNight}
                onChange={(e) => setPricePerNight(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Room
          </button>
        </form>
      </div>

      <div className="card">
        <div className="table-card-header">
          <div>
            <div className="table-card-title">Room list</div>
            <div className="table-card-subtitle">
              Total rooms: {rooms.length}
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-muted">Loading rooms...</p>
        ) : rooms.length === 0 ? (
          <p className="text-muted">No rooms yet. Add the first room above.</p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Room No</th>
                  <th>Type</th>
                  <th>Price / Night (₹)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((r) => (
                  <tr key={r._id}>
                    <td>{r.roomNumber}</td>
                    <td>{r.type}</td>
                    <td>{r.pricePerNight}</td>
                    <td>
                      <span className="badge badge-muted">{r.status}</span>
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
