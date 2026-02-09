import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState({
    master: location.pathname.includes('/admin/master'),
    assignments: location.pathname.includes('/admin/assignments'),
    monitoring: location.pathname.includes('/admin/monitoring'),
    bookings: location.pathname.includes('/admin/bookings'),
  });

  const toggleMenu = (menu) => {
    setMenuOpen(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  return (
    <div className="layout">
      <div className="sidebar">
        <h2 style={{ 
          color: '#fff', 
          padding: '20px 15px', 
          margin: 0, 
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          backgroundColor: '#1e40af'
        }}>Bus Management</h2>
        <ul style={{ 
          listStyle: 'none', 
          padding: '0', 
          margin: '0',
          display: 'flex',
          flexDirection: 'column',
          height: 'calc(100vh - 80px)'
        }}>
          <li style={{ padding: '0' }}>
            <Link 
              to="/admin" 
              style={{
                display: 'block',
                padding: '12px 20px',
                color: location.pathname === '/admin' ? '#fff' : '#d1d5db',
                textDecoration: 'none',
                backgroundColor: location.pathname === '/admin' ? '#3b82f6' : 'transparent',
                borderLeft: location.pathname === '/admin' ? '4px solid #60a5fa' : '4px solid transparent',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (location.pathname !== '/admin') {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== '/admin') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              Dashboard
            </Link>
          </li>
          
          {/* Master Menu */}
          <li 
            onClick={() => toggleMenu('master')}
            style={{
              padding: '12px 20px',
              cursor: 'pointer',
              color: '#fff',
              fontWeight: '600',
              backgroundColor: menuOpen.master ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
              borderLeft: menuOpen.master ? '4px solid #60a5fa' : '4px solid transparent',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!menuOpen.master) {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (!menuOpen.master) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span>Master</span>
            <span style={{ fontSize: '12px' }}>
              {menuOpen.master ? '▼' : '▶'}
            </span>
          </li>
          {menuOpen.master && (
            <>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/master/routes" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/master/routes') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/master/routes') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/master/routes') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/master/routes')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/master/routes')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Routes
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/master/vehicles/buses" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/master/vehicles/buses') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/master/vehicles/buses') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/master/vehicles/buses') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/master/vehicles/buses')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/master/vehicles/buses')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Buses
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/master/vehicles/cars" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/master/vehicles/cars') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/master/vehicles/cars') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/master/vehicles/cars') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/master/vehicles/cars')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/master/vehicles/cars')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Cars
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/master/drivers" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/master/drivers') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/master/drivers') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/master/drivers') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/master/drivers')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/master/drivers')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Drivers
                </Link>
              </li>
            </>
          )}

          {/* Assignments Menu */}
          <li 
            onClick={() => toggleMenu('assignments')}
            style={{
              padding: '12px 20px',
              cursor: 'pointer',
              color: '#fff',
              fontWeight: '600',
              backgroundColor: menuOpen.assignments ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
              borderLeft: menuOpen.assignments ? '4px solid #60a5fa' : '4px solid transparent',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!menuOpen.assignments) {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (!menuOpen.assignments) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span>Assignments</span>
            <span style={{ fontSize: '12px' }}>
              {menuOpen.assignments ? '▼' : '▶'}
            </span>
          </li>
          {menuOpen.assignments && (
            <>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/assignments/assign-route-vehicle" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/assignments/assign-route-vehicle') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/assignments/assign-route-vehicle') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/assignments/assign-route-vehicle') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/assignments/assign-route-vehicle')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/assignments/assign-route-vehicle')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Assign Route-Vehicle
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/assignments/assign-vehicle-driver" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/assignments/assign-vehicle-driver') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/assignments/assign-vehicle-driver') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/assignments/assign-vehicle-driver') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/assignments/assign-vehicle-driver')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/assignments/assign-vehicle-driver')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Assign Vehicle-Driver
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/assignments/schedule" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/assignments/schedule') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/assignments/schedule') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/assignments/schedule') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/assignments/schedule')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/assignments/schedule')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Schedule
                </Link>
              </li>
            </>
          )}

          {/* Monitoring Menu */}
          <li 
            onClick={() => toggleMenu('monitoring')}
            style={{
              padding: '12px 20px',
              cursor: 'pointer',
              color: '#fff',
              fontWeight: '600',
              backgroundColor: menuOpen.monitoring ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
              borderLeft: menuOpen.monitoring ? '4px solid #60a5fa' : '4px solid transparent',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!menuOpen.monitoring) {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (!menuOpen.monitoring) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span>Monitoring</span>
            <span style={{ fontSize: '12px' }}>
              {menuOpen.monitoring ? '▼' : '▶'}
            </span>
          </li>
          {menuOpen.monitoring && (
            <>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/monitoring/trip-status" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/monitoring/trip-status') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/monitoring/trip-status') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/monitoring/trip-status') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/monitoring/trip-status')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/monitoring/trip-status')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Trip Status
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/monitoring/vehicle-availability" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/monitoring/vehicle-availability') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/monitoring/vehicle-availability') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/monitoring/vehicle-availability') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/monitoring/vehicle-availability')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/monitoring/vehicle-availability')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Vehicle Availability
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/monitoring/driver-availability" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/monitoring/driver-availability') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/monitoring/driver-availability') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/monitoring/driver-availability') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/monitoring/driver-availability')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/monitoring/driver-availability')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Driver Availability
                </Link>
              </li>
            </>
          )}

          {/* Bookings Menu */}
          <li 
            onClick={() => toggleMenu('bookings')}
            style={{
              padding: '12px 20px',
              cursor: 'pointer',
              color: '#fff',
              fontWeight: '600',
              backgroundColor: menuOpen.bookings ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
              borderLeft: menuOpen.bookings ? '4px solid #60a5fa' : '4px solid transparent',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (!menuOpen.bookings) {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (!menuOpen.bookings) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span>Bookings</span>
            <span style={{ fontSize: '12px' }}>
              {menuOpen.bookings ? '▼' : '▶'}
            </span>
          </li>
          {menuOpen.bookings && (
            <>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/bookings/normal" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/bookings/normal') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/bookings/normal') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/bookings/normal') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/bookings/normal')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/bookings/normal')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Normal Bookings
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/bookings/group" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/bookings/group') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/bookings/group') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/bookings/group') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/bookings/group')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/bookings/group')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Group Bookings
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/bookings/recurring" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/bookings/recurring') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/bookings/recurring') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/bookings/recurring') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/bookings/recurring')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/bookings/recurring')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Recurring Bookings
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/bookings/off-peak" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/bookings/off-peak') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/bookings/off-peak') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/bookings/off-peak') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/bookings/off-peak')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/bookings/off-peak')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Off-Peak Bookings
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/bookings/approvals" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/bookings/approvals') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/bookings/approvals') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/bookings/approvals') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/bookings/approvals')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/bookings/approvals')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Approvals
                </Link>
              </li>
              <li style={{ padding: '0' }}>
                <Link 
                  to="/admin/bookings/refunds" 
                  style={{
                    display: 'block',
                    padding: '10px 20px 10px 30px',
                    color: location.pathname.includes('/admin/bookings/refunds') ? '#fff' : '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '14px',
                    backgroundColor: location.pathname.includes('/admin/bookings/refunds') ? '#3b82f6' : 'transparent',
                    borderLeft: location.pathname.includes('/admin/bookings/refunds') ? '4px solid #60a5fa' : '4px solid transparent',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!location.pathname.includes('/admin/bookings/refunds')) {
                      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!location.pathname.includes('/admin/bookings/refunds')) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Refunds
                </Link>
              </li>
            </>
          )}

          <li style={{ padding: '0' }}>
            <Link 
              to="/admin/reports" 
              style={{
                display: 'block',
                padding: '12px 20px',
                color: location.pathname.includes('/admin/reports') ? '#fff' : '#d1d5db',
                textDecoration: 'none',
                backgroundColor: location.pathname.includes('/admin/reports') ? '#3b82f6' : 'transparent',
                borderLeft: location.pathname.includes('/admin/reports') ? '4px solid #60a5fa' : '4px solid transparent',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (!location.pathname.includes('/admin/reports')) {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!location.pathname.includes('/admin/reports')) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              Reports
            </Link>
          </li>
          
          <li style={{ 
            marginTop: 'auto', 
            borderTop: '1px solid rgba(255,255,255,0.1)', 
            paddingTop: '20px',
            padding: '0'
          }}>
            <Link 
              to="/login" 
              style={{
                display: 'block',
                padding: '12px 20px',
                color: '#ef4444',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#ef4444';
              }}
            >
              Logout
            </Link>
          </li>
        </ul>
      </div>
      <div className="content" style={{
        flex: '1',
        backgroundColor: '#f3f4f6',
        overflowY: 'auto',
        padding: '20px'
      }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;