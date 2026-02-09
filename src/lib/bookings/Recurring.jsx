import { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';

const Recurring = () => {
  const [recurringBookings, setRecurringBookings] = useState([
    { 
      id: 1, 
      customerName: 'John Smith',
      customerEmail: 'john.smith@office.com',
      customerPhone: '+1 (555) 123-4567',
      passName: 'Office Commute Pass',
      organization: 'TechCorp Inc.',
      employeeId: 'TC-2024-001',
      route: 'Downtown Station to TechPark Campus', 
      frequency: 'Monthly',
      seats: 1, 
      price: 120,
      startDate: '2024-01-01', 
      endDate: '2024-12-31', 
      status: 'Active',
      paymentMethod: 'Auto-debit',
      lastPayment: '2024-01-15',
      nextPayment: '2024-02-15',
      totalTrips: 44,
      tripsRemaining: 40,
      vehiclePreference: 'EV-001, EV-005',
      passType: 'Monthly Unlimited',
      qrData: 'PASS:TC-2024-001:MONTHLY:VALID',
      notes: 'Priority seating requested'
    },
    { 
      id: 2, 
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@university.edu',
      customerPhone: '+1 (555) 987-6543',
      passName: 'Student Semester Pass',
      organization: 'City University',
      studentId: 'CU-2024-789',
      route: 'University Campus to Main Station', 
      frequency: 'Quarterly',
      seats: 1, 
      price: 320,
      startDate: '2024-01-15', 
      endDate: '2024-06-15', 
      status: 'Active',
      paymentMethod: 'Student Loan',
      lastPayment: '2024-01-10',
      nextPayment: '2024-04-10',
      totalTrips: 90,
      tripsRemaining: 75,
      vehiclePreference: 'Any',
      passType: 'Quarterly Student',
      qrData: 'PASS:CU-2024-789:QUARTERLY:VALID',
      notes: 'Valid for all campus routes'
    },
    { 
      id: 3, 
      customerName: 'Factory Transport',
      customerEmail: 'transport@factory.com',
      customerPhone: '+1 (555) 456-7890',
      passName: 'Factory Worker Shuttle',
      organization: 'Industrial Manufacturing Ltd.',
      groupId: 'FACT-2024-01',
      route: 'Workers Colony to Factory Zone', 
      frequency: 'Daily',
      seats: 25, 
      price: 2500,
      startDate: '2024-01-01', 
      endDate: '2024-03-31', 
      status: 'Expired',
      paymentMethod: 'Corporate Account',
      lastPayment: '2024-03-01',
      nextPayment: 'Renewal Required',
      totalTrips: 180,
      tripsRemaining: 0,
      vehiclePreference: 'EV-002, EV-006',
      passType: 'Daily Group',
      qrData: 'PASS:FACT-2024-01:DAILY:EXPIRED',
      notes: 'Three shifts per day'
    },
    { 
      id: 4, 
      customerName: 'Medical Staff',
      customerEmail: 'transport@hospital.org',
      customerPhone: '+1 (555) 321-0987',
      passName: 'Hospital Staff Pass',
      organization: 'City General Hospital',
      groupId: 'HOSP-2024-02',
      route: 'Hospital Campus to Staff Housing', 
      frequency: 'Monthly',
      seats: 15, 
      price: 1800,
      startDate: '2024-02-01', 
      endDate: '2024-12-31', 
      status: 'Active',
      paymentMethod: 'Hospital Admin',
      lastPayment: '2024-02-01',
      nextPayment: '2024-03-01',
      totalTrips: 330,
      tripsRemaining: 300,
      vehiclePreference: 'EV-004',
      passType: 'Monthly Medical',
      qrData: 'PASS:HOSP-2024-02:MONTHLY:VALID',
      notes: '24/7 service required'
    },
    { 
      id: 5, 
      customerName: 'Tourist Group',
      customerEmail: 'booking@tourcompany.com',
      customerPhone: '+1 (555) 654-3210',
      passName: 'Tourist City Pass',
      organization: 'ExploreCity Tours',
      groupId: 'TOUR-2024-03',
      route: 'Various Tourist Attractions', 
      frequency: 'Weekly',
      seats: 10, 
      price: 800,
      startDate: '2024-03-01', 
      endDate: '2024-05-31', 
      status: 'Active',
      paymentMethod: 'Tour Company',
      lastPayment: '2024-03-01',
      nextPayment: '2024-03-08',
      totalTrips: 65,
      tripsRemaining: 60,
      vehiclePreference: 'EV-007',
      passType: 'Weekly Tourist',
      qrData: 'PASS:TOUR-2024-03:WEEKLY:VALID',
      notes: 'Multilingual guide needed'
    },
    { 
      id: 6, 
      customerName: 'Annual Corporate',
      customerEmail: 'ceo@corporate.com',
      customerPhone: '+1 (555) 789-0123',
      passName: 'Executive Annual Pass',
      organization: 'Corporate Solutions Inc.',
      employeeId: 'EXEC-2024-001',
      route: 'Executive Residence to HQ Tower', 
      frequency: 'Annual',
      seats: 1, 
      price: 1200,
      startDate: '2024-01-01', 
      endDate: '2024-12-31', 
      status: 'Active',
      paymentMethod: 'Corporate Card',
      lastPayment: '2024-01-01',
      nextPayment: '2025-01-01',
      totalTrips: 260,
      tripsRemaining: 220,
      vehiclePreference: 'EV-003 (Luxury)',
      passType: 'Annual VIP',
      qrData: 'PASS:EXEC-2024-001:ANNUAL:VALID',
      notes: 'Executive class service only'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [frequencyFilter, setFrequencyFilter] = useState('All');
  const [organizationFilter, setOrganizationFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('endDate');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [viewMode, setViewMode] = useState('table');
  const [filteredBookings, setFilteredBookings] = useState([]);
  const qrRef = useRef(null);

  // New booking form state
  const [newBooking, setNewBooking] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    passName: '',
    organization: '',
    passType: 'Monthly',
    frequency: 'Monthly',
    route: '',
    seats: 1,
    price: 0,
    startDate: new Date().toISOString().split('T')[0],
    duration: 1,
    paymentMethod: 'Credit Card',
    vehiclePreference: '',
    notes: ''
  });

  // Frequencies and their durations
  const frequencies = [
    { value: 'Daily', label: 'Daily', durationUnit: 'days', basePrice: 50 },
    { value: 'Weekly', label: 'Weekly', durationUnit: 'weeks', basePrice: 250 },
    { value: 'Monthly', label: 'Monthly', durationUnit: 'months', basePrice: 1200 },
    { value: 'Quarterly', label: 'Quarterly', durationUnit: 'months', basePrice: 3200 },
    { value: 'Annual', label: 'Annual', durationUnit: 'months', basePrice: 12000 },
  ];

  const passTypes = [
    { value: 'Monthly Unlimited', label: 'Monthly Unlimited', frequency: 'Monthly' },
    { value: 'Quarterly Student', label: 'Quarterly Student', frequency: 'Quarterly' },
    { value: 'Annual VIP', label: 'Annual VIP', frequency: 'Annual' },
    { value: 'Daily Group', label: 'Daily Group', frequency: 'Daily' },
    { value: 'Weekly Tourist', label: 'Weekly Tourist', frequency: 'Weekly' },
    { value: 'Monthly Medical', label: 'Monthly Medical', frequency: 'Monthly' },
  ];

  // Get unique organizations and frequencies for filters
  const organizations = [...new Set(recurringBookings.map(b => b.organization))];
  const frequencyOptions = [...new Set(recurringBookings.map(b => b.frequency))];

  // Apply filters and sorting
  useEffect(() => {
    let result = [...recurringBookings];

    // Search filter
    if (searchTerm) {
      result = result.filter(booking =>
        booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.passName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (booking.employeeId && booking.employeeId.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (booking.groupId && booking.groupId.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(booking => booking.status === statusFilter);
    }

    // Frequency filter
    if (frequencyFilter !== 'All') {
      result = result.filter(booking => booking.frequency === frequencyFilter);
    }

    // Organization filter
    if (organizationFilter !== 'All') {
      result = result.filter(booking => booking.organization === organizationFilter);
    }

    // Type filter
    if (typeFilter !== 'All') {
      result = result.filter(booking => booking.passType === typeFilter);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'endDate':
          return new Date(a.endDate) - new Date(b.endDate);
        case 'startDate':
          return new Date(b.startDate) - new Date(a.startDate);
        case 'price':
          return b.price - a.price;
        case 'seats':
          return b.seats - a.seats;
        case 'customerName':
          return a.customerName.localeCompare(b.customerName);
        default:
          return 0;
      }
    });

    setFilteredBookings(result);
  }, [recurringBookings, searchTerm, statusFilter, frequencyFilter, organizationFilter, typeFilter, sortBy]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return '#10b981';
      case 'Expired':
        return '#ef4444';
      case 'Pending':
        return '#f59e0b';
      case 'Suspended':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return '🟢';
      case 'Expired':
        return '🔴';
      case 'Pending':
        return '🟡';
      case 'Suspended':
        return '⚫';
      default:
        return '❓';
    }
  };

  const getFrequencyColor = (frequency) => {
    switch (frequency) {
      case 'Daily':
        return '#f97316';
      case 'Weekly':
        return '#3b82f6';
      case 'Monthly':
        return '#8b5cf6';
      case 'Quarterly':
        return '#ec4899';
      case 'Annual':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const calculateEndDate = (startDate, frequency, duration) => {
    const start = new Date(startDate);
    const end = new Date(start);
    
    switch (frequency) {
      case 'Daily':
        end.setDate(start.getDate() + duration);
        break;
      case 'Weekly':
        end.setDate(start.getDate() + (duration * 7));
        break;
      case 'Monthly':
        end.setMonth(start.getMonth() + duration);
        break;
      case 'Quarterly':
        end.setMonth(start.getMonth() + (duration * 3));
        break;
      case 'Annual':
        end.setFullYear(start.getFullYear() + duration);
        break;
      default:
        end.setMonth(start.getMonth() + 1);
    }
    
    return end.toISOString().split('T')[0];
  };

  const calculatePrice = (frequency, seats, duration) => {
    const basePrice = frequencies.find(f => f.value === frequency)?.basePrice || 100;
    return basePrice * seats * duration;
  };

  const handleCreateBooking = () => {
    const newId = Math.max(...recurringBookings.map(b => b.id)) + 1;
    const endDate = calculateEndDate(newBooking.startDate, newBooking.frequency, newBooking.duration);
    const calculatedPrice = calculatePrice(newBooking.frequency, newBooking.seats, newBooking.duration);
    const passId = `${newBooking.organization.substring(0, 4).toUpperCase()}-2024-${newId.toString().padStart(3, '0')}`;
    
    const bookingToAdd = {
      id: newId,
      customerName: newBooking.customerName,
      customerEmail: newBooking.customerEmail,
      customerPhone: newBooking.customerPhone,
      passName: newBooking.passName || `${newBooking.frequency} ${newBooking.passType}`,
      organization: newBooking.organization,
      employeeId: newBooking.seats === 1 ? passId : undefined,
      groupId: newBooking.seats > 1 ? passId : undefined,
      route: newBooking.route,
      frequency: newBooking.frequency,
      seats: newBooking.seats,
      price: newBooking.price || calculatedPrice,
      startDate: newBooking.startDate,
      endDate: endDate,
      status: 'Active',
      paymentMethod: newBooking.paymentMethod,
      lastPayment: new Date().toISOString().split('T')[0],
      nextPayment: calculateEndDate(newBooking.startDate, newBooking.frequency, 1),
      totalTrips: calculateTotalTrips(newBooking.frequency, newBooking.duration),
      tripsRemaining: calculateTotalTrips(newBooking.frequency, newBooking.duration),
      vehiclePreference: newBooking.vehiclePreference,
      passType: newBooking.passType,
      qrData: `PASS:${passId}:${newBooking.frequency.toUpperCase()}:ACTIVE`,
      notes: newBooking.notes
    };

    setRecurringBookings([bookingToAdd, ...recurringBookings]);
    setShowNewBookingModal(false);
    resetNewBookingForm();
  };

  const calculateTotalTrips = (frequency, duration) => {
    switch (frequency) {
      case 'Daily':
        return duration * 30;
      case 'Weekly':
        return duration * 4;
      case 'Monthly':
        return duration * 22;
      case 'Quarterly':
        return duration * 3 * 22;
      case 'Annual':
        return duration * 12 * 22;
      default:
        return 22;
    }
  };

  const resetNewBookingForm = () => {
    setNewBooking({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      passName: '',
      organization: '',
      passType: 'Monthly',
      frequency: 'Monthly',
      route: '',
      seats: 1,
      price: 0,
      startDate: new Date().toISOString().split('T')[0],
      duration: 1,
      paymentMethod: 'Credit Card',
      vehiclePreference: '',
      notes: ''
    });
  };

  const handleDeleteBooking = (id) => {
    if (window.confirm('Are you sure you want to delete this recurring booking?')) {
      setRecurringBookings(recurringBookings.filter(booking => booking.id !== id));
    }
  };

  const handleRenewBooking = (id) => {
    const booking = recurringBookings.find(b => b.id === id);
    if (booking) {
      const today = new Date().toISOString().split('T')[0];
      const endDate = calculateEndDate(today, booking.frequency, 1);
      
      const updatedBooking = {
        ...booking,
        startDate: today,
        endDate: endDate,
        status: 'Active',
        lastPayment: today,
        nextPayment: calculateEndDate(today, booking.frequency, 1),
        tripsRemaining: calculateTotalTrips(booking.frequency, 1),
        qrData: booking.qrData.replace(/:EXPIRED|:INACTIVE/, ':ACTIVE')
      };
      
      setRecurringBookings(recurringBookings.map(b => 
        b.id === id ? updatedBooking : b
      ));
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Pass Name', 'Customer', 'Organization', 'Route', 'Frequency', 'Pass Type', 'Seats', 'Price', 'Start Date', 'End Date', 'Status', 'Trips Remaining', 'Payment Method', 'Next Payment'];
    const csvData = [
      headers.join(','),
      ...filteredBookings.map(booking => [
        booking.id,
        `"${booking.passName}"`,
        `"${booking.customerName}"`,
        `"${booking.organization}"`,
        `"${booking.route}"`,
        booking.frequency,
        booking.passType,
        booking.seats,
        booking.price,
        booking.startDate,
        booking.endDate,
        booking.status,
        booking.tripsRemaining,
        booking.paymentMethod,
        booking.nextPayment
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recurring_passes_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const downloadQRCode = () => {
    if (!selectedBooking || !qrRef.current) return;
    
    const svg = qrRef.current.querySelector('svg');
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `QR_Pass_${selectedBooking.passName.replace(/\s+/g, '_')}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const getStats = () => {
    const total = recurringBookings.length;
    const active = recurringBookings.filter(b => b.status === 'Active').length;
    const expired = recurringBookings.filter(b => b.status === 'Expired').length;
    const monthlyRevenue = recurringBookings
      .filter(b => b.status === 'Active')
      .reduce((sum, b) => {
        switch (b.frequency) {
          case 'Monthly':
            return sum + b.price;
          case 'Quarterly':
            return sum + (b.price / 3);
          case 'Annual':
            return sum + (b.price / 12);
          default:
            return sum + b.price;
        }
      }, 0);
    const totalSeats = recurringBookings.reduce((sum, b) => sum + b.seats, 0);
    const totalTripsRemaining = recurringBookings.reduce((sum, b) => sum + b.tripsRemaining, 0);

    return {
      total,
      active,
      expired,
      monthlyRevenue: monthlyRevenue.toFixed(2),
      totalSeats,
      totalTripsRemaining,
      renewalRate: ((active / total) * 100).toFixed(1)
    };
  };

  const getDaysRemaining = (endDate) => {
    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ marginBottom: '5px' }}>Recurring Bookings & Passes</h1>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>
            Manage monthly, quarterly, and annual passes with QR codes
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
            ➕ New Pass
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Active Passes</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
            {getStats().active}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {getStats().renewalRate}% renewal rate
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Monthly Revenue</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6', margin: 0 }}>
            ${getStats().monthlyRevenue}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            From {getStats().total} total passes
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Trips Remaining</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', margin: 0 }}>
            {getStats().totalTripsRemaining}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            Across all active passes
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Seats</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
            {getStats().totalSeats}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            Committed recurring capacity
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Search Passes</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px 8px 35px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="Search by name, organization, pass..."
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
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Frequency</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={frequencyFilter}
              onChange={(e) => setFrequencyFilter(e.target.value)}
            >
              <option value="All">All Frequencies</option>
              {frequencyOptions.map(freq => (
                <option key={freq} value={freq}>{freq}</option>
              ))}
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
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Pass Type</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Types</option>
              {passTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Sort By</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="endDate">Expiry Date (Soonest)</option>
              <option value="startDate">Start Date (Newest)</option>
              <option value="price">Price (High to Low)</option>
              <option value="seats">Seats (High to Low)</option>
              <option value="customerName">Customer Name (A-Z)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredBookings.length} of {recurringBookings.length} recurring passes
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {frequencyFilter !== 'All' && ` • Frequency: ${frequencyFilter}`}
          {organizationFilter !== 'All' && ` • Organization: ${organizationFilter}`}
          {typeFilter !== 'All' && ` • Type: ${typeFilter}`}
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
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Pass Details</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Frequency & Type</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Validity</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Payment & Trips</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id} style={{ transition: 'background-color 0.3s', ':hover': { backgroundColor: '#f9fafb' } }}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <strong style={{ color: '#3b82f6' }}>{booking.passName}</strong>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        👤 {booking.customerName}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        🏢 {booking.organization}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        🛣️ {booking.route}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ 
                        backgroundColor: getFrequencyColor(booking.frequency),
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        display: 'inline-block',
                        marginBottom: '5px'
                      }}>
                        {booking.frequency}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>{booking.passType}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        👥 {booking.seats} seat{booking.seats !== 1 ? 's' : ''} • 💰 ${booking.price}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>
                        📅 {booking.startDate} to {booking.endDate}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        {getDaysRemaining(booking.endDate)} days remaining
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        Next: {booking.nextPayment}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>💳 {booking.paymentMethod}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Last: {booking.lastPayment}
                      </div>
                      <div style={{ marginTop: '10px' }}>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>Trips</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{
                              height: '8px',
                              backgroundColor: '#e5e7eb',
                              borderRadius: '4px',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                height: '100%',
                                width: `${(booking.tripsRemaining / booking.totalTrips) * 100}%`,
                                backgroundColor: '#10b981',
                                borderRadius: '4px'
                              }}></div>
                            </div>
                          </div>
                          <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#10b981' }}>
                            {booking.tripsRemaining}/{booking.totalTrips}
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div
                      style={{
                        backgroundColor: getStatusColor(booking.status),
                        color: 'white',
                        padding: '6px 12px',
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
                    <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                      🚌 {booking.vehiclePreference}
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <button 
                        onClick={() => {
                          setSelectedBooking(booking);
                          setShowDetails(true);
                        }}
                        style={{ 
                          backgroundColor: '#3b82f6',
                          color: 'white',
                          padding: '8px',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px'
                        }}
                      >
                        👁️ Details
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedBooking(booking);
                          setShowQRModal(true);
                        }}
                        style={{ 
                          backgroundColor: '#8b5cf6',
                          color: 'white',
                          padding: '8px',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px'
                        }}
                      >
                        🏷️ QR Pass
                      </button>
                      <button 
                        onClick={() => handleRenewBooking(booking.id)}
                        style={{ 
                          backgroundColor: '#10b981',
                          color: 'white',
                          padding: '8px',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px'
                        }}
                        disabled={booking.status === 'Active'}
                      >
                        🔄 Renew
                      </button>
                      <button 
                        onClick={() => handleDeleteBooking(booking.id)}
                        style={{ 
                          backgroundColor: '#ef4444',
                          color: 'white',
                          padding: '8px',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px'
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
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
                  <h4 style={{ color: '#3b82f6', margin: 0 }}>{booking.passName}</h4>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    👤 {booking.customerName} • 🏢 {booking.organization}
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
                  <div style={{ 
                    backgroundColor: getFrequencyColor(booking.frequency),
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '10px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {booking.frequency}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>{booking.passType}</div>
                </div>
                
                <div style={{ fontSize: '14px', marginBottom: '5px' }}>🛣️ {booking.route}</div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  🚌 {booking.vehiclePreference}
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Seats</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>👥 {booking.seats}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Price</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#059669' }}>💰 ${booking.price}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Valid Until</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>📅 {booking.endDate}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Days Left</div>
                  <div style={{ 
                    fontSize: '14px', 
                    fontWeight: 'bold',
                    color: getDaysRemaining(booking.endDate) < 7 ? '#ef4444' : '#10b981'
                  }}>
                    {getDaysRemaining(booking.endDate)} days
                  </div>
                </div>
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                  <span>Trips Remaining</span>
                  <span>{booking.tripsRemaining}/{booking.totalTrips}</span>
                </div>
                <div style={{
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${(booking.tripsRemaining / booking.totalTrips) * 100}%`,
                    backgroundColor: '#10b981',
                    borderRadius: '4px'
                  }}></div>
                </div>
              </div>
              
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
                  👁️ Details
                </button>
                <button 
                  onClick={() => {
                    setSelectedBooking(booking);
                    setShowQRModal(true);
                  }}
                  style={{ 
                    flex: 1,
                    backgroundColor: '#8b5cf6',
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
                  🏷️ QR Pass
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pass Details Modal */}
      {showDetails && selectedBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '700px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Pass Details</h2>
              <button 
                onClick={() => setShowDetails(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Pass Information</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Pass Name</div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#3b82f6' }}>
                    {selectedBooking.passName}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Pass Type</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.passType}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Frequency</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: getFrequencyColor(selectedBooking.frequency) }}>
                    {selectedBooking.frequency}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Status</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: getStatusColor(selectedBooking.status) }}>
                    {getStatusIcon(selectedBooking.status)} {selectedBooking.status}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Customer Information</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Customer Name</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.customerName}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Organization</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.organization}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Contact Details</div>
                  <div style={{ fontSize: '14px' }}>📧 {selectedBooking.customerEmail}</div>
                  <div style={{ fontSize: '14px' }}>📞 {selectedBooking.customerPhone}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Pass ID</div>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>
                    {selectedBooking.employeeId || selectedBooking.groupId}
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Route Details</h4>
              <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '8px' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>
                  🛣️ {selectedBooking.route}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>
                  🚌 Vehicle Preference: {selectedBooking.vehiclePreference}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '5px' }}>
                  👥 Seats: {selectedBooking.seats}
                </div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Validity Period</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Start Date</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.startDate}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>End Date</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.endDate}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Days Remaining</div>
                  <div style={{ 
                    fontSize: '20px', 
                    fontWeight: 'bold',
                    color: getDaysRemaining(selectedBooking.endDate) < 7 ? '#ef4444' : '#10b981'
                  }}>
                    {getDaysRemaining(selectedBooking.endDate)} days
                  </div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Payment & Usage</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Price</div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>
                    ${selectedBooking.price}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Payment Method</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>💳 {selectedBooking.paymentMethod}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Next Payment</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>📅 {selectedBooking.nextPayment}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Trips Usage</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                    {selectedBooking.tripsRemaining}/{selectedBooking.totalTrips} trips remaining
                  </div>
                </div>
              </div>
            </div>
            
            {selectedBooking.notes && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Notes</h4>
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
                  setShowQRModal(true);
                }}
                style={{ backgroundColor: '#8b5cf6', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                View QR Pass
              </button>
              <button 
                onClick={() => handleRenewBooking(selectedBooking.id)}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                disabled={selectedBooking.status === 'Active'}
              >
                Renew Pass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && selectedBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '500px', width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>QR Pass - {selectedBooking.passName}</h2>
              <button 
                onClick={() => setShowQRModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div ref={qrRef} style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <div style={{ 
                padding: '20px',
                backgroundColor: '#f8fafc',
                borderRadius: '10px',
                border: '1px solid #e2e8f0'
              }}>
                <QRCodeSVG 
                  value={selectedBooking.qrData}
                  size={200}
                  level="H"
                  includeMargin={true}
                  style={{ display: 'block' }}
                />
              </div>
            </div>
            
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>Scan this QR code for pass verification</div>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '5px' }}>
                Pass ID: {selectedBooking.employeeId || selectedBooking.groupId}
              </div>
            </div>
            
            <div style={{ 
              backgroundColor: '#f0f9ff',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #bae6fd'
            }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#0369a1', marginBottom: '5px' }}>
                Pass Information
              </div>
              <div style={{ fontSize: '12px', color: '#475569' }}>
                <div>Pass: {selectedBooking.passName}</div>
                <div>Customer: {selectedBooking.customerName}</div>
                <div>Valid: {selectedBooking.startDate} to {selectedBooking.endDate}</div>
                <div>Status: {selectedBooking.status}</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button 
                onClick={downloadQRCode}
                style={{ 
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  padding: '10px 20px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                📥 Download QR
              </button>
              <button 
                onClick={() => setShowQRModal(false)}
                style={{ 
                  backgroundColor: '#6b7280',
                  color: 'white',
                  padding: '10px 20px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New/Edit Pass Modal */}
      {showNewBookingModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>New Recurring Pass</h2>
              <button 
                onClick={() => {
                  setShowNewBookingModal(false);
                  resetNewBookingForm();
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
                value={newBooking.customerName}
                onChange={(e) => setNewBooking({...newBooking, customerName: e.target.value})}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Email *</label>
                <input
                  type="email"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.customerEmail}
                  onChange={(e) => setNewBooking({...newBooking, customerEmail: e.target.value})}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Phone *</label>
                <input
                  type="tel"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.customerPhone}
                  onChange={(e) => setNewBooking({...newBooking, customerPhone: e.target.value})}
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Organization *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={newBooking.organization}
                onChange={(e) => setNewBooking({...newBooking, organization: e.target.value})}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Pass Name</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="e.g., Monthly Commute Pass"
                value={newBooking.passName}
                onChange={(e) => setNewBooking({...newBooking, passName: e.target.value})}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Pass Type *</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.passType}
                  onChange={(e) => {
                    const selectedPass = passTypes.find(pt => pt.value === e.target.value);
                    setNewBooking({...newBooking, 
                      passType: e.target.value,
                      frequency: selectedPass ? selectedPass.frequency : newBooking.frequency
                    });
                  }}
                >
                  {passTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Frequency *</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.frequency}
                  onChange={(e) => {
                    const freq = e.target.value;
                    setNewBooking({...newBooking, frequency: freq});
                    // Update duration for annual passes
                    if (freq === 'Annual') {
                      setNewBooking(prev => ({...prev, duration: 1}));
                    }
                  }}
                >
                  {frequencies.map(freq => (
                    <option key={freq.value} value={freq.value}>{freq.label}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Duration *</label>
                <input
                  type="number"
                  min="1"
                  max={newBooking.frequency === 'Annual' ? 5 : 12}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.duration}
                  onChange={(e) => setNewBooking({...newBooking, duration: parseInt(e.target.value) || 1})}
                />
                <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '2px' }}>
                  {newBooking.frequency === 'Annual' ? 'Years' : 
                   newBooking.frequency === 'Monthly' || newBooking.frequency === 'Quarterly' ? 'Months' :
                   newBooking.frequency === 'Weekly' ? 'Weeks' : 'Days'}
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Seats *</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.seats}
                  onChange={(e) => {
                    const seats = parseInt(e.target.value) || 1;
                    setNewBooking({...newBooking, seats: seats});
                  }}
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Route *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="e.g., Downtown to TechPark"
                value={newBooking.route}
                onChange={(e) => setNewBooking({...newBooking, route: e.target.value})}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Start Date *</label>
                <input
                  type="date"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.startDate}
                  onChange={(e) => setNewBooking({...newBooking, startDate: e.target.value})}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Payment Method</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.paymentMethod}
                  onChange={(e) => setNewBooking({...newBooking, paymentMethod: e.target.value})}
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Auto-debit">Auto-debit</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Corporate Account">Corporate Account</option>
                  <option value="Student Loan">Student Loan</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Vehicle Preference</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="e.g., EV-001, EV-005"
                value={newBooking.vehiclePreference}
                onChange={(e) => setNewBooking({...newBooking, vehiclePreference: e.target.value})}
              />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Notes</label>
              <textarea
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '60px' }}
                placeholder="Any special requirements or notes..."
                value={newBooking.notes}
                onChange={(e) => setNewBooking({...newBooking, notes: e.target.value})}
              />
            </div>
            
            <div style={{ 
              backgroundColor: '#f0f9ff',
              padding: '15px',
              borderRadius: '6px',
              marginBottom: '20px',
              border: '1px solid #bae6fd'
            }}>
              <div style={{ fontWeight: 'bold', color: '#0369a1', marginBottom: '5px' }}>📊 Price Summary</div>
              <div style={{ fontSize: '14px', color: '#475569' }}>
                <div>Frequency: {newBooking.frequency}</div>
                <div>Duration: {newBooking.duration} {newBooking.frequency === 'Annual' ? 'year(s)' : 
                      newBooking.frequency === 'Monthly' || newBooking.frequency === 'Quarterly' ? 'month(s)' :
                      newBooking.frequency === 'Weekly' ? 'week(s)' : 'day(s)'}</div>
                <div>Seats: {newBooking.seats}</div>
                <div>Calculated Price: ${calculatePrice(newBooking.frequency, newBooking.seats, newBooking.duration)}</div>
                <div>Valid Until: {calculateEndDate(newBooking.startDate, newBooking.frequency, newBooking.duration)}</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => {
                  setShowNewBookingModal(false);
                  resetNewBookingForm();
                }}
                style={{ backgroundColor: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleCreateBooking}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Create Pass
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recurring;