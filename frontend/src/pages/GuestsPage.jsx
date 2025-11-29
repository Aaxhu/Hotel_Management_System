import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';
import Modal from '../components/Modal';

export default function GuestsPage() {
  const [guests, setGuests] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);

  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [vipStatus, setVipStatus] = useState('Standard');

  useEffect(() => {
    const loadGuests = async () => {
      try {
        const res = await axiosClient.get('/guests');
        setGuests(res.data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load guests');
      } finally {
        setLoading(false);
      }
    };

    loadGuests();
  }, []);

  const openModal = () => {
    
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setIdNumber('');
    setVipStatus('Standard');
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSaveGuest = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/guests', {
        firstName,
        lastName,
        email,
        phone,
        idNumber,
        vipStatus,
      });

      setGuests((prev) => [res.data, ...prev]);
      toast.success('Guest added successfully!');
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error('Failed to add guest');
    }
  };

  const filteredGuests = guests.filter((g) => {
    const fullName = `${g.firstName || ''} ${g.lastName || ''}`.toLowerCase();
    const term = search.toLowerCase();
    return (
      fullName.includes(term) ||
      (g.email || '').toLowerCase().includes(term) ||
      (g.phone || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="page">
      <div className="card">
        <h2 className="card-title">Guests</h2>
        <p className="card-subtitle">
          Manage guest profiles and quickly search by name, email or phone.
        </p>

        <div className="guests-toolbar">
          <input
            className="guests-search"
            placeholder="Search guests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" onClick={openModal}>
            + Add Guest
          </button>
        </div>
      </div>

      <div className="card">
        <div className="table-card-header">
          <div>
            <div className="table-card-title">Guest list</div>
            <div className="table-card-subtitle">
              Total guests: {guests.length}
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-muted">Loading guests...</p>
        ) : filteredGuests.length === 0 ? (
          <p className="text-muted">No guests found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>ID Number</th>
                  <th>VIP</th>
                </tr>
              </thead>
              <tbody>
                {filteredGuests.map((g) => (
                  <tr key={g._id}>
                    <td>{`${g.firstName} ${g.lastName || ''}`}</td>
                    <td>{g.email || '-'}</td>
                    <td>{g.phone || '-'}</td>
                    <td>{g.idNumber || '-'}</td>
                    <td>
                      <span
                        className={
                          g.vipStatus === 'VIP'
                            ? 'badge badge-success'
                            : 'badge badge-muted'
                        }
                      >
                        {g.vipStatus || 'Standard'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal for Add Guest */}
      <Modal
        isOpen={isModalOpen}
        title="Add New Guest"
        onClose={closeModal}
      >
        <form className="form" onSubmit={handleSaveGuest}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                placeholder="John"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 555 0101"
            />
          </div>

          <div className="form-group">
            <label className="form-label">ID / Passport Number</label>
            <input
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              placeholder="A1234567"
            />
          </div>

          <div className="form-group">
            <label className="form-label">VIP Status</label>
            <select
              value={vipStatus}
              onChange={(e) => setVipStatus(e.target.value)}
            >
              <option value="Standard">Standard</option>
              <option value="VIP">VIP</option>
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '0.5rem',
              marginTop: '0.5rem',
            }}
          >
            <button
              type="button"
              className="btn btn-ghost"
              onClick={closeModal}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Guest
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
