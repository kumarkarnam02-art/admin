import { useState, useEffect } from 'react';
import { Search, Filter, Plus, Eye, Edit, Trash2, Calendar, User, MapPin, Users, DollarSign, Download } from 'lucide-react';

const Normal = () => {
  const [bookings, setBookings] = useState([
    { 
      id: 1, 
      customer: 'John Doe', 
      customerEmail: 'john@example.com',
      customerPhone: '+1 (555) 123-4567',
      route: 'City A to City B', 
      departure: '09:00 AM',
      arrival: '11:30 AM',
      date: '2024-01-15', 
      seats: 2, 
      fare: 50,
      status: 'Confirmed',
      paymentMethod: 'Credit Card',
      bookingTime: '2024-01-14 15:30',
      vehicle: 'EV-001',
      driver: 'Robert Chen',
      notes: 'Window seats preferred'
    },
    { 
      id: 2, 
      customer: 'Jane Smith', 
      customerEmail: 'jane@example.com',
      customerPhone: '+1 (555) 987-6543',
      route: 'City C to City D', 
      departure: '02:00 PM',
      arrival: '05:15 PM',
      date: '2024-01-15', 
      seats: 1, 
      fare: 18,
      status: 'Pending',
      paymentMethod: 'Pending',
      bookingTime: '2024-01-14 18:45',
      vehicle: 'EV-002',
      driver: 'Maria Garcia',
      notes: 'Special assistance required'
    },
    { 
      id: 3, 
      customer: 'Bob Johnson', 
      customerEmail: 'bob@example.com',
      customerPhone: '+1 (555) 456-7890',
      route: 'City E to City F', 
      departure: '08:30 AM',
      arrival: '12:45 PM',
      date: '2024-01-16', 
      seats: 4, 
      fare: 140,
      status: 'Confirmed',
      paymentMethod: 'PayPal',
      bookingTime: '2024-01-15 10:20',
      vehicle: 'EV-005',
      driver: 'Michael Brown',
      notes: 'Family with children'
    },
    { 
      id: 4, 
      customer: 'Alice Brown', 
      customerEmail: 'alice@example.com',
      customerPhone: '+1 (555) 321-0987',
      route: 'City G to City H', 
      departure: '10:00 AM',
      arrival: '03:30 PM',
      date: '2024-01-16', 
      seats: 3, 
      fare: 84,
      status: 'Cancelled',
      paymentMethod: 'Credit Card',
      bookingTime: '2024-01-15 14:15',
      vehicle: 'EV-003',
      driver: 'James Wilson',
      notes: 'Cancelled due to schedule conflict'
    },
    { 
      id: 5, 
      customer: 'Charlie Wilson', 
      customerEmail: 'charlie@example.com',
      customerPhone: '+1 (555) 654-3210',
      route: 'City I to City J', 
      departure: '01:00 PM',
      arrival: '04:45 PM',
      date: '2024-01-17', 
      seats: 2, 
      fare: 65,
      status: 'Confirmed',
      paymentMethod: 'Cash',
      bookingTime: '2024-01-16 09:30',
      vehicle: 'EV-006',
      driver: 'Lisa Martinez',
      notes: ''
    },
    { 
      id: 6, 
      customer: 'David Lee', 
      customerEmail: 'david@example.com',
      customerPhone: '+1 (555) 789-0123',
      route: 'City K to City L', 
      departure: '11:00 AM',
      arrival: '02:15 PM',
      date: '2024-01-17', 
      seats: 1, 
      fare: 25,
      status: 'Pending',
      paymentMethod: 'Pending',
      bookingTime: '2024-01-16 20:15',
      vehicle: 'EV-007',
      driver: 'David Lee',
      notes: 'Student discount applied'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  const [filteredBookings, setFilteredBookings] = useState([]);

  // New booking form state
  const [newBooking, setNewBooking] = useState({
    customer: '',
    customerEmail: '',
    customerPhone: '',
    route: '',
    date: '',
    departure: '09:00',
    arrival: '12:00',
    seats: 1,
    fare: 0,
    status: 'Pending',
    paymentMethod: 'Credit Card',
    notes: ''
  });

  // Apply filters and sorting
  useEffect(() => {
    let result = [...bookings];

    // Search filter
    if (searchTerm) {
      result = result.filter(booking =>
        booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.id.toString().includes(searchTerm)
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(booking => booking.status === statusFilter);
    }

    // Date filter
    if (dateFilter) {
      result = result.filter(booking => booking.date === dateFilter);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'fare':
          return b.fare - a.fare;
        case 'seats':
          return b.seats - a.seats;
        case 'customer':
          return a.customer.localeCompare(b.customer);
        default:
          return 0;
      }
    });

    setFilteredBookings(result);
  }, [bookings, searchTerm, statusFilter, dateFilter, sortBy]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return '#10b981';
      case 'Pending':
        return '#f59e0b';
      case 'Cancelled':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Confirmed':
        return '✅';
      case 'Pending':
        return '⏳';
      case 'Cancelled':
        return '❌';
      default:
        return '❓';
    }
  };

  const handleCreateBooking = () => {
    const newId = Math.max(...bookings.map(b => b.id)) + 1;
    const bookingToAdd = {
      ...newBooking,
      id: newId,
      fare: parseFloat(newBooking.fare),
      bookingTime: new Date().toISOString().split('T')[0] + ' ' + 
                  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      vehicle: 'EV-00' + (newId % 8 + 1),
      driver: ['Robert Chen', 'Maria Garcia', 'James Wilson', 'Sarah Johnson', 'Michael Brown', 'Lisa Martinez', 'David Lee', 'Emily Davis'][newId % 8]
    };

    setBookings([bookingToAdd, ...bookings]);
    setShowNewBookingModal(false);
    setNewBooking({
      customer: '',
      customerEmail: '',
      customerPhone: '',
      route: '',
      date: '',
      departure: '09:00',
      arrival: '12:00',
      seats: 1,
      fare: 0,
      status: 'Pending',
      paymentMethod: 'Credit Card',
      notes: ''
    });
  };

  const handleDeleteBooking = (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      setBookings(bookings.filter(booking => booking.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setBookings(bookings.map(booking =>
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Customer', 'Email', 'Phone', 'Route', 'Date', 'Seats', 'Fare', 'Status', 'Payment Method', 'Booking Time'];
    const csvData = [
      headers.join(','),
      ...filteredBookings.map(booking => [
        booking.id,
        `"${booking.customer}"`,
        `"${booking.customerEmail}"`,
        `"${booking.customerPhone}"`,
        `"${booking.route}"`,
        booking.date,
        booking.seats,
        booking.fare,
        booking.status,
        booking.paymentMethod,
        `"${booking.bookingTime}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookings_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getStats = () => {
    const total = bookings.length;
    const confirmed = bookings.filter(b => b.status === 'Confirmed').length;
    const pending = bookings.filter(b => b.status === 'Pending').length;
    const cancelled = bookings.filter(b => b.status === 'Cancelled').length;
    const totalRevenue = bookings
      .filter(b => b.status === 'Confirmed')
      .reduce((sum, b) => sum + b.fare, 0);
    const averageFare = confirmed > 0 ? totalRevenue / confirmed : 0;
    const totalSeats = bookings.reduce((sum, b) => sum + b.seats, 0);

    return {
      total,
      confirmed,
      pending,
      cancelled,
      totalRevenue,
      averageFare: averageFare.toFixed(2),
      totalSeats
    };
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ marginBottom: '5px' }}>Normal Bookings</h1>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>
            Manage and track all normal bus bookings
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={exportToCSV}
            style={{ 
              backgroundColor: '#10b981',
              color: 'white',
              padding: '10px 16px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px'
            }}
          >
            <Download size={16} />
            Export CSV
          </button>
          <button 
            onClick={() => setShowNewBookingModal(true)}
            style={{ 
              backgroundColor: '#3b82f6',
              color: 'white',
              padding: '10px 16px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px'
            }}
          >
            <Plus size={16} />
            New Booking
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Bookings</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
            {getStats().total}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {getStats().totalSeats} total seats
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Confirmed</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
            {getStats().confirmed}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {((getStats().confirmed / getStats().total) * 100).toFixed(1)}% of total
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Revenue</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6', margin: 0 }}>
            ${getStats().totalRevenue}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            Avg: ${getStats().averageFare} per booking
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Pending</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', margin: 0 }}>
            {getStats().pending}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            Need confirmation
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Search Bookings</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px 8px 35px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="Search by customer, route, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Status Filter</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Date Filter</label>
            <input
              type="date"
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Sort By</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Date (Newest First)</option>
              <option value="fare">Fare (High to Low)</option>
              <option value="seats">Seats (High to Low)</option>
              <option value="customer">Customer Name</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredBookings.length} of {bookings.length} bookings
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {dateFilter && ` • Date: ${dateFilter}`}
        </div>
      </div>

      {/* Toggle View Mode */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div>
          <button 
            onClick={() => setViewMode('table')}
            style={{ 
              backgroundColor: viewMode === 'table' ? '#3b82f6' : '#e5e7eb',
              color: viewMode === 'table' ? 'white' : '#374151',
              padding: '8px 16px',
              border: 'none',
              borderRight: 'none',
              borderTopLeftRadius: '6px',
              borderBottomLeftRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Table View
          </button>
          <button 
            onClick={() => setViewMode('card')}
            style={{ 
              backgroundColor: viewMode === 'card' ? '#3b82f6' : '#e5e7eb',
              color: viewMode === 'card' ? 'white' : '#374151',
              padding: '8px 16px',
              border: 'none',
              borderTopRightRadius: '6px',
              borderBottomRightRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Card View
          </button>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' && (
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Booking ID</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Customer</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Route</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Date & Time</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Seats</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Fare</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id} style={{ transition: 'background-color 0.3s', ':hover': { backgroundColor: '#f9fafb' } }}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <strong style={{ color: '#3b82f6' }}>#{booking.id.toString().padStart(6, '0')}</strong>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ fontWeight: '500' }}>{booking.customer}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{booking.customerEmail}</div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div>{booking.route}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {booking.departure} - {booking.arrival}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div>{booking.date}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        Booked: {booking.bookingTime}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Users size={16} />
                      {booking.seats}
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ fontWeight: 'bold', color: '#059669' }}>
                      ${booking.fare}
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div
                      style={{
                        backgroundColor: getStatusColor(booking.status),
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      {getStatusIcon(booking.status)} {booking.status}
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => {
                          setSelectedBooking(booking);
                          setShowDetails(true);
                        }}
                        style={{ 
                          backgroundColor: '#3b82f6',
                          color: 'white',
                          padding: '6px 12px',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedBooking(booking);
                          setShowNewBookingModal(true);
                        }}
                        style={{ 
                          backgroundColor: '#f59e0b',
                          color: 'white',
                          padding: '6px 12px',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <Edit size={14} />
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteBooking(booking.id)}
                        style={{ 
                          backgroundColor: '#ef4444',
                          color: 'white',
                          padding: '6px 12px',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                    <select
                      style={{ marginTop: '8px', width: '100%', padding: '6px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
                      value={booking.status}
                      onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                    >
                      <option value="Confirmed">Confirm</option>
                      <option value="Pending">Set Pending</option>
                      <option value="Cancelled">Cancel</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Card View */}
      {viewMode === 'card' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {filteredBookings.map((booking) => (
            <div 
              key={booking.id}
              style={{ 
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '10px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                border: `2px solid ${getStatusColor(booking.status)}`,
                transition: 'all 0.3s',
                ':hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <h4 style={{ color: '#3b82f6', margin: 0 }}>#{booking.id.toString().padStart(6, '0')}</h4>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    Booked: {booking.bookingTime}
                  </div>
                </div>
                <div style={{ 
                  padding: '4px 12px',
                  backgroundColor: getStatusColor(booking.status),
                  color: 'white',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                  {getStatusIcon(booking.status)} {booking.status}
                </div>
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <User size={16} color="#6b7280" />
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{booking.customer}</div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>{booking.customerEmail}</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <MapPin size={16} color="#6b7280" />
                  <div>
                    <div style={{ fontWeight: '500' }}>{booking.route}</div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      {booking.departure} → {booking.arrival}
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <Calendar size={16} color="#6b7280" />
                  <div>
                    <div style={{ fontWeight: '500' }}>{booking.date}</div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Vehicle: {booking.vehicle} • Driver: {booking.driver}
                    </div>
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Seats</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Users size={16} />
                    {booking.seats}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Fare</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#059669', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <DollarSign size={16} />
                    ${booking.fare}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Payment</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>{booking.paymentMethod}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Contact</div>
                  <div style={{ fontSize: '12px' }}>{booking.customerPhone}</div>
                </div>
              </div>
              
              {booking.notes && (
                <div style={{ 
                  backgroundColor: '#f3f4f6',
                  padding: '8px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: '#6b7280',
                  marginBottom: '15px'
                }}>
                  📝 {booking.notes}
                </div>
              )}
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => {
                    setSelectedBooking(booking);
                    setShowDetails(true);
                  }}
                  style={{ 
                    flex: 1,
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    padding: '8px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px'
                  }}
                >
                  <Eye size={14} />
                  View Details
                </button>
                <button 
                  onClick={() => handleStatusChange(booking.id, 'Confirmed')}
                  style={{ 
                    flex: 1,
                    backgroundColor: '#10b981',
                    color: 'white',
                    padding: '8px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                  disabled={booking.status === 'Confirmed'}
                >
                  Confirm
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Details Modal */}
      {showDetails && selectedBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Booking Details</h2>
              <button 
                onClick={() => setShowDetails(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Booking Information</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Booking ID</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#3b82f6' }}>
                    #{selectedBooking.id.toString().padStart(6, '0')}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Status</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: getStatusColor(selectedBooking.status) }}>
                    {getStatusIcon(selectedBooking.status)} {selectedBooking.status}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Booking Time</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.bookingTime}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Payment Method</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.paymentMethod}</div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Customer Information</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Customer Name</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.customer}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Email</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.customerEmail}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Phone</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.customerPhone}</div>
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Trip Details</h4>
              <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Route</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedBooking.route}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Date</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedBooking.date}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Departure</div>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>{selectedBooking.departure}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Arrival</div>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>{selectedBooking.arrival}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Vehicle & Driver</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Vehicle</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.vehicle}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Driver</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.driver}</div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Fare Details</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Seats</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.seats} seat(s)</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Fare</div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>${selectedBooking.fare}</div>
                </div>
              </div>
            </div>
            
            {selectedBooking.notes && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Notes</h4>
                <div style={{ backgroundColor: '#fef3c7', padding: '10px', borderRadius: '6px' }}>
                  {selectedBooking.notes}
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => setShowDetails(false)}
                style={{ backgroundColor: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Close
              </button>
              <button 
                onClick={() => {
                  setShowDetails(false);
                  setShowNewBookingModal(true);
                }}
                style={{ backgroundColor: '#3b82f6', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Edit Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New/Edit Booking Modal */}
      {showNewBookingModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '500px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>
                {selectedBooking ? `Edit Booking #${selectedBooking.id.toString().padStart(6, '0')}` : 'New Booking'}
              </h2>
              <button 
                onClick={() => {
                  setShowNewBookingModal(false);
                  setSelectedBooking(null);
                  setNewBooking({
                    customer: '',
                    customerEmail: '',
                    customerPhone: '',
                    route: '',
                    date: '',
                    departure: '09:00',
                    arrival: '12:00',
                    seats: 1,
                    fare: 0,
                    status: 'Pending',
                    paymentMethod: 'Credit Card',
                    notes: ''
                  });
                }}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Customer Name *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={selectedBooking ? selectedBooking.customer : newBooking.customer}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, customer: e.target.value})
                  : setNewBooking({...newBooking, customer: e.target.value})
                }
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Email *</label>
                <input
                  type="email"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.customerEmail : newBooking.customerEmail}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, customerEmail: e.target.value})
                    : setNewBooking({...newBooking, customerEmail: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Phone *</label>
                <input
                  type="tel"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.customerPhone : newBooking.customerPhone}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, customerPhone: e.target.value})
                    : setNewBooking({...newBooking, customerPhone: e.target.value})
                  }
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Route *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={selectedBooking ? selectedBooking.route : newBooking.route}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, route: e.target.value})
                  : setNewBooking({...newBooking, route: e.target.value})
                }
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Date *</label>
                <input
                  type="date"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.date : newBooking.date}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, date: e.target.value})
                    : setNewBooking({...newBooking, date: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Status</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.status : newBooking.status}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, status: e.target.value})
                    : setNewBooking({...newBooking, status: e.target.value})
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Departure Time</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.departure : newBooking.departure}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, departure: e.target.value})
                    : setNewBooking({...newBooking, departure: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Arrival Time</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.arrival : newBooking.arrival}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, arrival: e.target.value})
                    : setNewBooking({...newBooking, arrival: e.target.value})
                  }
                />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Seats *</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.seats : newBooking.seats}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, seats: parseInt(e.target.value)})
                    : setNewBooking({...newBooking, seats: parseInt(e.target.value)})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Fare ($) *</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.fare : newBooking.fare}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, fare: parseFloat(e.target.value)})
                    : setNewBooking({...newBooking, fare: parseFloat(e.target.value)})
                  }
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Payment Method</label>
              <select
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={selectedBooking ? selectedBooking.paymentMethod : newBooking.paymentMethod}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, paymentMethod: e.target.value})
                  : setNewBooking({...newBooking, paymentMethod: e.target.value})
                }
              >
                <option value="Credit Card">Credit Card</option>
                <option value="PayPal">PayPal</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Notes</label>
              <textarea
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '80px' }}
                placeholder="Any special requirements or notes..."
                value={selectedBooking ? selectedBooking.notes : newBooking.notes}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, notes: e.target.value})
                  : setNewBooking({...newBooking, notes: e.target.value})
                }
              />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => {
                  setShowNewBookingModal(false);
                  setSelectedBooking(null);
                  setNewBooking({
                    customer: '',
                    customerEmail: '',
                    customerPhone: '',
                    route: '',
                    date: '',
                    departure: '09:00',
                    arrival: '12:00',
                    seats: 1,
                    fare: 0,
                    status: 'Pending',
                    paymentMethod: 'Credit Card',
                    notes: ''
                  });
                }}
                style={{ backgroundColor: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (selectedBooking) {
                    // Update existing booking
                    setBookings(bookings.map(b => 
                      b.id === selectedBooking.id ? selectedBooking : b
                    ));
                    setSelectedBooking(null);
                  } else {
                    // Create new booking
                    handleCreateBooking();
                  }
                  setShowNewBookingModal(false);
                }}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                {selectedBooking ? 'Update Booking' : 'Create Booking'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Normal;