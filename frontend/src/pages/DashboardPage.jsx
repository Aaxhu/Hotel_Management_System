import { useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { toast } from 'react-toastify';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalRooms: 0,
    totalBookings: 0,
    todaysCheckins: 0,
  });
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [statsRes, roomsRes, bookingsRes] = await Promise.all([
          axiosClient.get('/stats/overview'),
          axiosClient.get('/rooms'),
          axiosClient.get('/bookings'),
        ]);

        setStats(statsRes.data);
        setRooms(roomsRes.data);
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, []);

  
  const derived = useMemo(() => {
    const totalRooms = stats.totalRooms || rooms.length || 0;
    const totalBookings = stats.totalBookings || bookings.length || 0;
    const todaysCheckins = stats.todaysCheckins || 0;

    const availableRooms = rooms.filter(
      (r) => (r.status || '').toLowerCase() === 'available'
    ).length;

   
    const occupancyRate =
      totalRooms > 0 ? Math.round((totalBookings / totalRooms) * 100) : 0;

    const totalRevenue = bookings.reduce(
      (sum, b) => sum + (Number(b.totalAmount) || 0),
      0
    );

    
    const today = new Date();
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dayKey = d.toISOString().slice(0, 10);
      const count = bookings.filter(
        (b) => (b.checkInDate || '').slice(0, 10) === dayKey
      ).length;
      last7.push({
        label: d.toLocaleDateString(undefined, { weekday: 'short' }),
        count,
      });
    }
    const maxCount = last7.reduce((m, d) => Math.max(m, d.count), 1);

    return {
      totalRooms,
      totalBookings,
      todaysCheckins,
      availableRooms,
      occupancyRate,
      totalRevenue,
      last7,
      maxCount,
    };
  }, [stats, rooms, bookings]);

  if (loading) {
    return (
      <div className="page">
        <div className="card">
          <h2 className="card-title">Dashboard</h2>
          <p className="text-muted">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2 className="card-title">Dashboard</h2>
          <p className="card-subtitle">
            Overview of bookings, occupancy, revenue and room availability.
          </p>
        </div>
        <div className="dashboard-header-actions">
          <span className="dashboard-pill">Auto layout</span>
          <span className="dashboard-pill">Modern design</span>
          <span className="dashboard-pill">Hotel widgets</span>
        </div>
      </div>

      {/* Top stat row */}
      <div className="dash-stat-row">
        <div className="dash-stat-card soft-green">
          <div className="dash-stat-label">New Bookings</div>
          <div className="dash-stat-value">{derived.totalBookings}</div>
          <div className="dash-stat-footer">vs last week (demo)</div>
        </div>

        <div className="dash-stat-card soft-blue">
          <div className="dash-stat-label">Check-ins Today</div>
          <div className="dash-stat-value">{derived.todaysCheckins}</div>
          <div className="dash-stat-footer">Guests arriving today</div>
        </div>

        <div className="dash-stat-card soft-yellow">
          <div className="dash-stat-label">Occupancy Rate</div>
          <div className="dash-stat-value">{derived.occupancyRate}%</div>
          <div className="dash-stat-footer">
            Based on rooms vs bookings (simple)
          </div>
        </div>

        <div className="dash-stat-card soft-purple">
          <div className="dash-stat-label">Total Revenue</div>
          <div className="dash-stat-value">₹{derived.totalRevenue}</div>
          <div className="dash-stat-footer">All bookings combined</div>
        </div>
      </div>

      {/* Main layout */}
      <div className="dash-main-grid">
        {/* Left side: charts / widgets */}
        <div className="dash-main-left">
          {/* Room availability */}
          <div className="card">
            <div className="dash-card-head">
              <div>
                <div className="dash-card-title">Room availability</div>
                <div className="dash-card-subtitle">
                  Available vs occupied rooms
                </div>
              </div>
            </div>

            <div className="room-availability-bar">
              {derived.availableRooms > 0 && (
                <div
                  className="room-availability-segment available"
                  style={{
                    flex:
                      derived.availableRooms ||
                      1,
                  }}
                >
                  <span>Available ({derived.availableRooms})</span>
                </div>
              )}
              {derived.totalRooms - derived.availableRooms > 0 && (
                <div
                  className="room-availability-segment occupied"
                  style={{
                    flex:
                      derived.totalRooms - derived.availableRooms ||
                      1,
                  }}
                >
                  <span>
                    Occupied ({derived.totalRooms - derived.availableRooms})
                  </span>
                </div>
              )}
              {derived.totalRooms === 0 && (
                <div className="room-availability-empty">
                  No rooms yet – add rooms to see availability.
                </div>
              )}
            </div>
          </div>

          {/* Revenue trend */}
          <div className="card">
            <div className="dash-card-head">
              <div>
                <div className="dash-card-title">Check-ins – last 7 days</div>
                <div className="dash-card-subtitle">
                  Simple bar chart based on check-in dates.
                </div>
              </div>
            </div>

            <div className="dash-bar-chart">
              {derived.last7.map((d) => (
                <div key={d.label} className="dash-bar-item">
                  <div className="dash-bar">
                    <div
                      className="dash-bar-inner"
                      style={{
                        height:
                          d.count === 0
                            ? '4px'
                            : `${(d.count / derived.maxCount) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="dash-bar-label">{d.label}</div>
                  <div className="dash-bar-count">
                    {d.count > 0 ? d.count : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side: rating + tasks (static demo) */}
        <div className="dash-main-right">
          <div className="card">
            <div className="dash-card-head">
              <div>
                <div className="dash-card-title">Overall rating</div>
                <div className="dash-card-subtitle">
                  Demo ratings to show design.
                </div>
              </div>
            </div>

            <div className="rating-main">
              <div className="rating-score">4.6</div>
              <div className="rating-text">
                <div className="rating-label">Impressive</div>
                <div className="rating-sub">Based on guest feedback (demo)</div>
              </div>
            </div>

            <div className="rating-bars">
              {['Facilities', 'Cleanliness', 'Service', 'Comfort', 'Location'].map(
                (k, idx) => (
                  <div key={k} className="rating-row">
                    <span className="rating-row-label">{k}</span>
                    <div className="rating-row-bar">
                      <div
                        className="rating-row-fill"
                        style={{ width: `${80 + idx * 3}%` }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="card">
            <div className="dash-card-head">
              <div>
                <div className="dash-card-title">Today&apos;s tasks</div>
                <div className="dash-card-subtitle">
                  Example housekeeping / front-desk tasks.
                </div>
              </div>
            </div>

            <ul className="task-list">
              <li className="task-item">
                <span className="task-dot" />
                Prepare rooms for check-ins today.
              </li>
              <li className="task-item">
                <span className="task-dot" />
                Confirm late checkout requests with guests.
              </li>
              <li className="task-item">
                <span className="task-dot" />
                Update pricing for weekend dates.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
