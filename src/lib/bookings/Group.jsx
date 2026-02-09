import { useState, useEffect } from 'react';

const Group = () => {
  const [groupBookings, setGroupBookings] = useState([
    { 
      id: 1, 
      groupName: 'Tech Conference 2024', 
      contactName: 'John Smith',
      contactEmail: 'john.smith@techconf.com',
      contactPhone: '+1 (555) 123-4567',
      organization: 'Tech Innovators Inc.',
      route: 'City A Convention Center to City B Airport', 
      departure: '08:00 AM',
      arrival: '10:30 AM',
      date: '2024-01-20', 
      passengers: 25,
      vehicleType: 'Electric Coach',
      vehicleRequired: 'EV-002, EV-005',
      fare: 625,
      status: 'Confirmed',
      paymentMethod: 'Bank Transfer',
      bookingTime: '2024-01-15 14:30',
      specialRequirements: 'WiFi required, luggage space for equipment',
      notes: 'Conference attendees with name tags',
      discount: 15,
      totalAmount: 531.25
    },
    { 
      id: 2, 
      groupName: 'Springfield High School Trip', 
      contactName: 'Sarah Johnson',
      contactEmail: 's.johnson@springfield.edu',
      contactPhone: '+1 (555) 987-6543',
      organization: 'Springfield High School',
      route: 'Springfield High to City D Museum District', 
      departure: '09:00 AM',
      arrival: '11:45 AM',
      date: '2024-01-22', 
      passengers: 40,
      vehicleType: 'Electric Double Decker',
      vehicleRequired: 'EV-006',
      fare: 720,
      status: 'Pending',
      paymentMethod: 'School Purchase Order',
      bookingTime: '2024-01-18 10:15',
      specialRequirements: '2 chaperones, emergency contacts list',
      notes: 'Students aged 14-17, teacher supervision',
      discount: 20,
      totalAmount: 576.00
    },
    { 
      id: 3, 
      groupName: 'Anderson-Miller Wedding', 
      contactName: 'Emily Anderson',
      contactEmail: 'emily@andersonwedding.com',
      contactPhone: '+1 (555) 456-7890',
      organization: 'Private Event',
      route: 'St. Mary Church to Grand Hotel Reception', 
      departure: '04:00 PM',
      arrival: '04:45 PM',
      date: '2024-01-25', 
      passengers: 15,
      vehicleType: 'Electric Sleeper',
      vehicleRequired: 'EV-003',
      fare: 525,
      status: 'Confirmed',
      paymentMethod: 'Credit Card',
      bookingTime: '2024-01-10 16:45',
      specialRequirements: 'Decorated vehicle, champagne toast setup',
      notes: 'Wedding party - formal attire',
      discount: 10,
      totalAmount: 472.50
    },
    { 
      id: 4, 
      groupName: 'Corporate Retreat Transport', 
      contactName: 'Michael Chen',
      contactEmail: 'mchen@corporate.com',
      contactPhone: '+1 (555) 321-0987',
      organization: 'TechSolutions Corp',
      route: 'Downtown Office to Mountain Resort', 
      departure: '07:30 AM',
      arrival: '10:15 AM',
      date: '2024-01-28', 
      passengers: 32,
      vehicleType: 'Electric City Bus',
      vehicleRequired: 'EV-001, EV-008',
      fare: 850,
      status: 'Confirmed',
      paymentMethod: 'Corporate Account',
      bookingTime: '2024-01-12 11:20',
      specialRequirements: 'Coffee service, presentation screen',
      notes: 'Employees only, corporate IDs required',
      discount: 12,
      totalAmount: 748.00
    },
    { 
      id: 5, 
      groupName: 'Senior Center Outing', 
      contactName: 'Robert Wilson',
      contactEmail: 'r.wilson@seniorcenter.org',
      contactPhone: '+1 (555) 654-3210',
      organization: 'Golden Years Senior Center',
      route: 'Senior Center to Botanical Gardens', 
      departure: '10:00 AM',
      arrival: '10:45 AM',
      date: '2024-02-01', 
      passengers: 28,
      vehicleType: 'Electric Minibus (Accessible)',
      vehicleRequired: 'EV-004, EV-007',
      fare: 420,
      status: 'Pending',
      paymentMethod: 'Grant Funding',
      bookingTime: '2024-01-20 09:30',
      specialRequirements: 'Wheelchair accessibility, medical supplies storage',
      notes: 'Average age 75+, mobility assistance needed',
      discount: 25,
      totalAmount: 315.00
    },
    { 
      id: 6, 
      groupName: 'Sports Team Away Game', 
      contactName: 'Coach David Martinez',
      contactEmail: 'coach.david@sportsteam.com',
      contactPhone: '+1 (555) 789-0123',
      organization: 'City United Football Club',
      route: 'City Stadium to Rival City Arena', 
      departure: '01:00 PM',
      arrival: '03:30 PM',
      date: '2024-02-05', 
      passengers: 35,
      vehicleType: 'Electric Coach',
      vehicleRequired: 'EV-002',
      fare: 700,
      status: 'Confirmed',
      paymentMethod: 'Team Sponsorship',
      bookingTime: '2024-01-22 13:45',
      specialRequirements: 'Equipment trailer, team seating arrangement',
      notes: 'Players, coaching staff, and medical team',
      discount: 18,
      totalAmount: 574.00
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [organizationFilter, setOrganizationFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [sizeFilter, setSizeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showNewGroupModal, setShowNewGroupModal] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  const [filteredBookings, setFilteredBookings] = useState([]);

  // New group booking form state
  const [newGroupBooking, setNewGroupBooking] = useState({
    groupName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    organization: '',
    route: '',
    date: '',
    departure: '09:00',
    arrival: '12:00',
    passengers: 10,
    vehicleType: 'Electric Coach',
    fare: 0,
    discount: 0,
    status: 'Pending',
    paymentMethod: 'Credit Card',
    specialRequirements: '',
    notes: ''
  });

  // Get unique organizations for filter
  const organizations = [...new Set(groupBookings.map(b => b.organization))];

  // Apply filters and sorting
  useEffect(() => {
    let result = [...groupBookings];

    // Search filter
    if (searchTerm) {
      result = result.filter(booking =>
        booking.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.id.toString().includes(searchTerm)
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(booking => booking.status === statusFilter);
    }

    // Organization filter
    if (organizationFilter !== 'All') {
      result = result.filter(booking => booking.organization === organizationFilter);
    }

    // Date filter
    if (dateFilter) {
      result = result.filter(booking => booking.date === dateFilter);
    }

    // Size filter
    if (sizeFilter !== 'All') {
      switch (sizeFilter) {
        case 'small':
          result = result.filter(booking => booking.passengers <= 15);
          break;
        case 'medium':
          result = result.filter(booking => booking.passengers > 15 && booking.passengers <= 30);
          break;
        case 'large':
          result = result.filter(booking => booking.passengers > 30);
          break;
      }
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'passengers':
          return b.passengers - a.passengers;
        case 'totalAmount':
          return b.totalAmount - a.totalAmount;
        case 'groupName':
          return a.groupName.localeCompare(b.groupName);
        case 'organization':
          return a.organization.localeCompare(b.organization);
        default:
          return 0;
      }
    });

    setFilteredBookings(result);
  }, [groupBookings, searchTerm, statusFilter, organizationFilter, dateFilter, sizeFilter, sortBy]);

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

  const getGroupSizeLabel = (passengers) => {
    if (passengers <= 15) return { label: 'Small Group', color: '#10b981' };
    if (passengers <= 30) return { label: 'Medium Group', color: '#3b82f6' };
    return { label: 'Large Group', color: '#8b5cf6' };
  };

  const handleCreateGroupBooking = () => {
    const newId = Math.max(...groupBookings.map(b => b.id)) + 1;
    const discountAmount = (newGroupBooking.fare * newGroupBooking.discount) / 100;
    const totalAmount = newGroupBooking.fare - discountAmount;
    
    const bookingToAdd = {
      ...newGroupBooking,
      id: newId,
      fare: parseFloat(newGroupBooking.fare),
      discount: parseFloat(newGroupBooking.discount),
      totalAmount: totalAmount,
      bookingTime: new Date().toISOString().split('T')[0] + ' ' + 
                  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      vehicleRequired: 'To be assigned'
    };

    setGroupBookings([bookingToAdd, ...groupBookings]);
    setShowNewGroupModal(false);
    setNewGroupBooking({
      groupName: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      organization: '',
      route: '',
      date: '',
      departure: '09:00',
      arrival: '12:00',
      passengers: 10,
      vehicleType: 'Electric Coach',
      fare: 0,
      discount: 0,
      status: 'Pending',
      paymentMethod: 'Credit Card',
      specialRequirements: '',
      notes: ''
    });
  };

  const handleDeleteBooking = (id) => {
    if (window.confirm('Are you sure you want to delete this group booking?')) {
      setGroupBookings(groupBookings.filter(booking => booking.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setGroupBookings(groupBookings.map(booking =>
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Group Name', 'Organization', 'Contact', 'Email', 'Phone', 'Route', 'Date', 'Passengers', 'Vehicle Type', 'Base Fare', 'Discount %', 'Total Amount', 'Status', 'Payment Method', 'Special Requirements'];
    const csvData = [
      headers.join(','),
      ...filteredBookings.map(booking => [
        booking.id,
        `"${booking.groupName}"`,
        `"${booking.organization}"`,
        `"${booking.contactName}"`,
        `"${booking.contactEmail}"`,
        `"${booking.contactPhone}"`,
        `"${booking.route}"`,
        booking.date,
        booking.passengers,
        `"${booking.vehicleType}"`,
        booking.fare,
        booking.discount + '%',
        booking.totalAmount,
        booking.status,
        booking.paymentMethod,
        `"${booking.specialRequirements || ''}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `group_bookings_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getStats = () => {
    const total = groupBookings.length;
    const confirmed = groupBookings.filter(b => b.status === 'Confirmed').length;
    const pending = groupBookings.filter(b => b.status === 'Pending').length;
    const totalPassengers = groupBookings.reduce((sum, b) => sum + b.passengers, 0);
    const totalRevenue = groupBookings
      .filter(b => b.status === 'Confirmed')
      .reduce((sum, b) => sum + b.totalAmount, 0);
    const averageGroupSize = total > 0 ? totalPassengers / total : 0;
    const totalDiscount = groupBookings.reduce((sum, b) => sum + (b.fare * b.discount / 100), 0);

    return {
      total,
      confirmed,
      pending,
      totalPassengers,
      totalRevenue,
      averageGroupSize: averageGroupSize.toFixed(1),
      totalDiscount: totalDiscount.toFixed(2)
    };
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ marginBottom: '5px' }}>Group Bookings</h1>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>
            Manage group transportation requests and bulk bookings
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
            📥 Export CSV
          </button>
          <button 
            onClick={() => setShowNewGroupModal(true)}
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
            ➕ New Group Booking
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Group Bookings</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
            {getStats().total}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {getStats().totalPassengers} total passengers
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Confirmed Groups</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
            {getStats().confirmed}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {((getStats().confirmed / getStats().total) * 100).toFixed(1)}% confirmed
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Group Revenue</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6', margin: 0 }}>
            ${getStats().totalRevenue}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            Avg: {getStats().averageGroupSize} passengers/group
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Discounts Given</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', margin: 0 }}>
            ${getStats().totalDiscount}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            Group discount total
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Search Groups</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px 8px 35px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="Search by group name, organization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}>🔍</span>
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
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Organization</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={organizationFilter}
              onChange={(e) => setOrganizationFilter(e.target.value)}
            >
              <option value="All">All Organizations</option>
              {organizations.map(org => (
                <option key={org} value={org}>{org}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Group Size</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value)}
            >
              <option value="All">All Sizes</option>
              <option value="small">Small (≤15)</option>
              <option value="medium">Medium (16-30)</option>
              <option value="large">Large (31+)</option>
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
              <option value="passengers">Group Size (Large to Small)</option>
              <option value="totalAmount">Total Amount (High to Low)</option>
              <option value="groupName">Group Name (A-Z)</option>
              <option value="organization">Organization (A-Z)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredBookings.length} of {groupBookings.length} group bookings
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {organizationFilter !== 'All' && ` • Organization: ${organizationFilter}`}
          {sizeFilter !== 'All' && ` • Size: ${sizeFilter}`}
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
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Group & Organization</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Route & Date</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Passengers</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Amount</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => {
                const groupSize = getGroupSizeLabel(booking.passengers);
                
                return (
                  <tr key={booking.id} style={{ transition: 'background-color 0.3s', ':hover': { backgroundColor: '#f9fafb' } }}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <strong style={{ color: '#3b82f6' }}>#GB{booking.id.toString().padStart(4, '0')}</strong>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <div style={{ fontWeight: '500' }}>{booking.groupName}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>{booking.organization}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          👤 {booking.contactName} • 📧 {booking.contactEmail}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <div>{booking.route}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          📅 {booking.date} • 🕐 {booking.departure} - {booking.arrival}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          🚌 {booking.vehicleType}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <div style={{ 
                          backgroundColor: groupSize.color,
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '10px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {groupSize.label}
                        </div>
                        <div style={{ fontWeight: 'bold' }}>{booking.passengers}</div>
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        👥 Passengers
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#059669', fontSize: '16px' }}>
                          ${booking.totalAmount}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          <span style={{ textDecoration: 'line-through', color: '#9ca3af' }}>
                            ${booking.fare}
                          </span>
                          <span style={{ color: '#10b981', marginLeft: '5px' }}>
                            -{booking.discount}%
                          </span>
                        </div>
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
                          👁️ View
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedBooking(booking);
                            setShowNewGroupModal(true);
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
                          ✏️ Edit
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
                          🗑️ Delete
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
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Card View */}
      {viewMode === 'card' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
          {filteredBookings.map((booking) => {
            const groupSize = getGroupSizeLabel(booking.passengers);
            
            return (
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
                    <h4 style={{ color: '#3b82f6', margin: 0 }}>#GB{booking.id.toString().padStart(4, '0')}</h4>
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
                    <span>🏢</span>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{booking.groupName}</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>{booking.organization}</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span>👤</span>
                    <div>
                      <div style={{ fontWeight: '500' }}>{booking.contactName}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {booking.contactEmail} • {booking.contactPhone}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span>📍</span>
                    <div>
                      <div style={{ fontWeight: '500' }}>{booking.route}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {booking.departure} → {booking.arrival}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>Date</div>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      📅 {booking.date}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>Passengers</div>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      👥 {booking.passengers}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>Vehicle</div>
                    <div style={{ fontSize: '14px', fontWeight: '500' }}>🚌 {booking.vehicleType}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>Group Size</div>
                    <div style={{ 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      backgroundColor: groupSize.color,
                      color: 'white',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      display: 'inline-block'
                    }}>
                      {groupSize.label}
                    </div>
                  </div>
                </div>
                
                <div style={{ 
                  backgroundColor: '#f3f4f6',
                  padding: '15px',
                  borderRadius: '8px',
                  marginBottom: '15px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Base Fare</div>
                      <div style={{ fontSize: '18px', fontWeight: 'bold' }}>${booking.fare}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Discount</div>
                      <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#10b981' }}>-{booking.discount}%</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Amount</div>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>${booking.totalAmount}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                    💳 {booking.paymentMethod}
                  </div>
                </div>
                
                {booking.specialRequirements && (
                  <div style={{ 
                    backgroundColor: '#fef3c7',
                    padding: '10px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: '#92400e',
                    marginBottom: '15px'
                  }}>
                    📋 Special Requirements: {booking.specialRequirements}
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
                      padding: '10px',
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
                    👁️ View Details
                  </button>
                  <button 
                    onClick={() => handleStatusChange(booking.id, 'Confirmed')}
                    style={{ 
                      flex: 1,
                      backgroundColor: '#10b981',
                      color: 'white',
                      padding: '10px',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                    disabled={booking.status === 'Confirmed'}
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Group Booking Details Modal */}
      {showDetails && selectedBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '700px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Group Booking Details</h2>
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
                    #GB{selectedBooking.id.toString().padStart(4, '0')}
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
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Group Information</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Group Name</div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedBooking.groupName}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Organization</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.organization}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Contact Person</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.contactName}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Contact Details</div>
                  <div style={{ fontSize: '14px' }}>{selectedBooking.contactEmail}</div>
                  <div style={{ fontSize: '14px' }}>{selectedBooking.contactPhone}</div>
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Transportation Details</h4>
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
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Duration</div>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>
                      {(() => {
                        const dep = new Date(`2000-01-01T${selectedBooking.departure}`);
                        const arr = new Date(`2000-01-01T${selectedBooking.arrival}`);
                        const diff = (arr - dep) / (1000 * 60 * 60);
                        return `${diff.toFixed(1)} hours`;
                      })()}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '10px' }}>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>Vehicle Requirements</div>
                  <div style={{ fontSize: '16px', fontWeight: '500' }}>
                    {selectedBooking.vehicleType} • {selectedBooking.vehicleRequired}
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Group Details</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Passengers</div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{selectedBooking.passengers}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Group Size Category</div>
                  <div style={{ 
                    fontSize: '14px', 
                    fontWeight: 'bold',
                    backgroundColor: getGroupSizeLabel(selectedBooking.passengers).color,
                    color: 'white',
                    padding: '5px 12px',
                    borderRadius: '12px',
                    display: 'inline-block'
                  }}>
                    {getGroupSizeLabel(selectedBooking.passengers).label}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Financial Details</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Base Fare</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', textDecoration: 'line-through', color: '#9ca3af' }}>
                    ${selectedBooking.fare}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Discount Applied</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
                    {selectedBooking.discount}% (${(selectedBooking.fare * selectedBooking.discount / 100).toFixed(2)})
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Amount</div>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#059669' }}>
                    ${selectedBooking.totalAmount}
                  </div>
                </div>
              </div>
            </div>
            
            {selectedBooking.specialRequirements && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Special Requirements</h4>
                <div style={{ backgroundColor: '#fef3c7', padding: '10px', borderRadius: '6px' }}>
                  {selectedBooking.specialRequirements}
                </div>
              </div>
            )}
            
            {selectedBooking.notes && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Additional Notes</h4>
                <div style={{ backgroundColor: '#f3f4f6', padding: '10px', borderRadius: '6px' }}>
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
                  setShowNewGroupModal(true);
                }}
                style={{ backgroundColor: '#3b82f6', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Edit Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New/Edit Group Booking Modal */}
      {showNewGroupModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>
                {selectedBooking ? `Edit Group Booking #GB${selectedBooking.id.toString().padStart(4, '0')}` : 'New Group Booking'}
              </h2>
              <button 
                onClick={() => {
                  setShowNewGroupModal(false);
                  setSelectedBooking(null);
                  setNewGroupBooking({
                    groupName: '',
                    contactName: '',
                    contactEmail: '',
                    contactPhone: '',
                    organization: '',
                    route: '',
                    date: '',
                    departure: '09:00',
                    arrival: '12:00',
                    passengers: 10,
                    vehicleType: 'Electric Coach',
                    fare: 0,
                    discount: 0,
                    status: 'Pending',
                    paymentMethod: 'Credit Card',
                    specialRequirements: '',
                    notes: ''
                  });
                }}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Group Name *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={selectedBooking ? selectedBooking.groupName : newGroupBooking.groupName}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, groupName: e.target.value})
                  : setNewGroupBooking({...newGroupBooking, groupName: e.target.value})
                }
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Organization *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={selectedBooking ? selectedBooking.organization : newGroupBooking.organization}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, organization: e.target.value})
                  : setNewGroupBooking({...newGroupBooking, organization: e.target.value})
                }
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Contact Name *</label>
                <input
                  type="text"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.contactName : newGroupBooking.contactName}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, contactName: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, contactName: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Contact Email *</label>
                <input
                  type="email"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.contactEmail : newGroupBooking.contactEmail}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, contactEmail: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, contactEmail: e.target.value})
                  }
                />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Contact Phone *</label>
                <input
                  type="tel"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.contactPhone : newGroupBooking.contactPhone}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, contactPhone: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, contactPhone: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Status</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.status : newGroupBooking.status}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, status: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, status: e.target.value})
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Route *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="e.g., City A Convention Center to City B Airport"
                value={selectedBooking ? selectedBooking.route : newGroupBooking.route}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, route: e.target.value})
                  : setNewGroupBooking({...newGroupBooking, route: e.target.value})
                }
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Date *</label>
                <input
                  type="date"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.date : newGroupBooking.date}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, date: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, date: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Vehicle Type</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.vehicleType : newGroupBooking.vehicleType}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, vehicleType: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, vehicleType: e.target.value})
                  }
                >
                  <option value="Electric Coach">Electric Coach</option>
                  <option value="Electric City Bus">Electric City Bus</option>
                  <option value="Electric Double Decker">Electric Double Decker</option>
                  <option value="Electric Sleeper">Electric Sleeper</option>
                  <option value="Electric Minibus (Accessible)">Electric Minibus (Accessible)</option>
                  <option value="Multiple Vehicles">Multiple Vehicles</option>
                </select>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Departure Time</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.departure : newGroupBooking.departure}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, departure: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, departure: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Arrival Time</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.arrival : newGroupBooking.arrival}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, arrival: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, arrival: e.target.value})
                  }
                />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Passengers *</label>
                <input
                  type="number"
                  min="5"
                  max="100"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.passengers : newGroupBooking.passengers}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, passengers: parseInt(e.target.value)})
                    : setNewGroupBooking({...newGroupBooking, passengers: parseInt(e.target.value)})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Base Fare ($) *</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.fare : newGroupBooking.fare}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, fare: parseFloat(e.target.value)})
                    : setNewGroupBooking({...newGroupBooking, fare: parseFloat(e.target.value)})
                  }
                />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Discount (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.discount : newGroupBooking.discount}
                  onChange={(e) => {
                    const value = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
                    if (selectedBooking) {
                      setSelectedBooking({...selectedBooking, discount: value});
                    } else {
                      setNewGroupBooking({...newGroupBooking, discount: value});
                    }
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Payment Method</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedBooking ? selectedBooking.paymentMethod : newGroupBooking.paymentMethod}
                  onChange={(e) => selectedBooking 
                    ? setSelectedBooking({...selectedBooking, paymentMethod: e.target.value})
                    : setNewGroupBooking({...newGroupBooking, paymentMethod: e.target.value})
                  }
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Corporate Account">Corporate Account</option>
                  <option value="School Purchase Order">School Purchase Order</option>
                  <option value="Grant Funding">Grant Funding</option>
                  <option value="Team Sponsorship">Team Sponsorship</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Special Requirements</label>
              <textarea
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '80px' }}
                placeholder="Any special requirements (accessibility, equipment, etc.)..."
                value={selectedBooking ? selectedBooking.specialRequirements : newGroupBooking.specialRequirements}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, specialRequirements: e.target.value})
                  : setNewGroupBooking({...newGroupBooking, specialRequirements: e.target.value})
                }
              />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Additional Notes</label>
              <textarea
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '60px' }}
                placeholder="Any additional notes..."
                value={selectedBooking ? selectedBooking.notes : newGroupBooking.notes}
                onChange={(e) => selectedBooking 
                  ? setSelectedBooking({...selectedBooking, notes: e.target.value})
                  : setNewGroupBooking({...newGroupBooking, notes: e.target.value})
                }
              />
            </div>
            
            {!selectedBooking && (
              <div style={{ 
                backgroundColor: '#f0f9ff',
                padding: '15px',
                borderRadius: '6px',
                marginBottom: '20px',
                border: '1px solid #bae6fd'
              }}>
                <div style={{ fontWeight: 'bold', color: '#0369a1', marginBottom: '5px' }}>📊 Price Calculation</div>
                <div style={{ fontSize: '14px', color: '#475569' }}>
                  Base Fare: ${newGroupBooking.fare || 0}<br />
                  Discount: {newGroupBooking.discount || 0}% (${((newGroupBooking.fare || 0) * (newGroupBooking.discount || 0) / 100).toFixed(2)})<br />
                  <strong>Total Amount: ${((newGroupBooking.fare || 0) * (1 - (newGroupBooking.discount || 0) / 100)).toFixed(2)}</strong>
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => {
                  setShowNewGroupModal(false);
                  setSelectedBooking(null);
                  setNewGroupBooking({
                    groupName: '',
                    contactName: '',
                    contactEmail: '',
                    contactPhone: '',
                    organization: '',
                    route: '',
                    date: '',
                    departure: '09:00',
                    arrival: '12:00',
                    passengers: 10,
                    vehicleType: 'Electric Coach',
                    fare: 0,
                    discount: 0,
                    status: 'Pending',
                    paymentMethod: 'Credit Card',
                    specialRequirements: '',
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
                    const discountAmount = (selectedBooking.fare * selectedBooking.discount) / 100;
                    const totalAmount = selectedBooking.fare - discountAmount;
                    const updatedBooking = {
                      ...selectedBooking,
                      totalAmount: totalAmount
                    };
                    
                    setGroupBookings(groupBookings.map(b => 
                      b.id === selectedBooking.id ? updatedBooking : b
                    ));
                    setSelectedBooking(null);
                  } else {
                    // Create new booking
                    handleCreateGroupBooking();
                  }
                  setShowNewGroupModal(false);
                }}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                {selectedBooking ? 'Update Group Booking' : 'Create Group Booking'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Group;