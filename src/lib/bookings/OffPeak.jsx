import { useState, useEffect } from 'react';

const OffPeak = () => {
  // Off-peak schedules with date ranges
  const [offPeakSchedules, setOffPeakSchedules] = useState([
    {
      id: 1,
      name: 'Morning Off-Peak',
      description: 'Late morning hours',
      timeSlot: '10:00 AM - 12:00 PM',
      startTime: '10:00',
      endTime: '12:00',
      discount: 15,
      vehicleType: 'Electric City Bus',
      routes: ['Downtown to TechPark', 'Campus to Mall'],
      status: 'Active',
      maxCapacity: 40,
      availableSeats: 25,
      daysActive: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      dateRangeType: 'recurring', // 'recurring', 'specific', 'custom'
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      recurringPattern: 'weekly', // 'daily', 'weekly', 'monthly', 'custom'
      specificDates: [],
      createdDate: '2024-01-01'
    },
    {
      id: 2,
      name: 'Afternoon Off-Peak',
      description: 'Early afternoon hours',
      timeSlot: '02:00 PM - 04:00 PM',
      startTime: '14:00',
      endTime: '16:00',
      discount: 20,
      vehicleType: 'Electric Coach',
      routes: ['Airport to Downtown', 'Suburbs to City Center'],
      status: 'Active',
      maxCapacity: 45,
      availableSeats: 30,
      daysActive: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      dateRangeType: 'recurring',
      startDate: '2024-01-01',
      endDate: '2024-06-30',
      recurringPattern: 'weekly',
      specificDates: [],
      createdDate: '2024-01-01'
    },
    {
      id: 3,
      name: 'Evening Off-Peak',
      description: 'Late evening hours',
      timeSlot: '08:00 PM onwards',
      startTime: '20:00',
      endTime: '23:59',
      discount: 25,
      vehicleType: 'Electric Minibus',
      routes: ['City Center to Residential Areas', 'Entertainment District'],
      status: 'Active',
      maxCapacity: 30,
      availableSeats: 15,
      daysActive: ['Friday', 'Saturday', 'Sunday'],
      dateRangeType: 'specific',
      startDate: '2024-03-01',
      endDate: '2024-05-31',
      recurringPattern: 'weekly',
      specificDates: ['2024-03-15', '2024-03-22', '2024-03-29', '2024-04-05'],
      createdDate: '2024-02-15'
    },
    {
      id: 4,
      name: 'Weekend Special',
      description: 'All day weekend discount',
      timeSlot: 'All Day',
      startTime: '08:00',
      endTime: '22:00',
      discount: 30,
      vehicleType: 'Electric Double Decker',
      routes: ['Tourist Routes', 'Scenic Routes'],
      status: 'Active',
      maxCapacity: 80,
      availableSeats: 60,
      daysActive: ['Saturday', 'Sunday'],
      dateRangeType: 'recurring',
      startDate: '2024-01-15',
      endDate: '2024-12-31',
      recurringPattern: 'weekly',
      specificDates: [],
      createdDate: '2024-01-15'
    },
    {
      id: 5,
      name: 'Summer Festival Special',
      description: 'Special discount during summer festival',
      timeSlot: '04:00 PM - 08:00 PM',
      startTime: '16:00',
      endTime: '20:00',
      discount: 35,
      vehicleType: 'Electric Sleeper',
      routes: ['Festival Grounds to City Center'],
      status: 'Active',
      maxCapacity: 50,
      availableSeats: 35,
      daysActive: ['Friday', 'Saturday', 'Sunday'],
      dateRangeType: 'specific',
      startDate: '2024-07-01',
      endDate: '2024-07-31',
      recurringPattern: 'daily',
      specificDates: ['2024-07-05', '2024-07-06', '2024-07-07', '2024-07-12', '2024-07-13', '2024-07-14'],
      createdDate: '2024-06-15'
    }
  ]);

  // Off-peak bookings
  const [offPeakBookings, setOffPeakBookings] = useState([
    { 
      id: 1, 
      bookingId: 'OP-001',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      scheduleId: 2,
      scheduleName: 'Afternoon Off-Peak',
      route: 'Airport to Downtown', 
      date: '2024-01-15', 
      time: '14:30',
      seats: 2, 
      baseFare: 50,
      discount: 20,
      discountAmount: 10,
      finalFare: 40,
      status: 'Confirmed',
      paymentMethod: 'Credit Card',
      bookingTime: '2024-01-14 16:45',
      vehicleAssigned: 'EV-002',
      notes: 'Window seats preferred'
    },
    { 
      id: 2, 
      bookingId: 'OP-002',
      customerName: 'ExploreCity Tours',
      customerEmail: 'bookings@explorecity.com',
      customerPhone: '+1 (555) 987-6543',
      scheduleId: 4,
      scheduleName: 'Weekend Special',
      route: 'Tourist Route #1', 
      date: '2024-01-20', 
      time: '11:00',
      seats: 15, 
      baseFare: 270,
      discount: 35, // 30% base + 5% group
      discountAmount: 94.5,
      finalFare: 175.5,
      status: 'Confirmed',
      paymentMethod: 'Tour Company',
      bookingTime: '2024-01-12 10:30',
      vehicleAssigned: 'EV-006',
      notes: 'Tour group with guide'
    },
    { 
      id: 3, 
      bookingId: 'OP-003',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.j@university.edu',
      customerPhone: '+1 (555) 456-7890',
      scheduleId: 1,
      scheduleName: 'Morning Off-Peak',
      route: 'Campus to Mall', 
      date: '2024-01-17', 
      time: '11:15',
      seats: 1, 
      baseFare: 35,
      discount: 15,
      discountAmount: 5.25,
      finalFare: 29.75,
      status: 'Pending',
      paymentMethod: 'Pending',
      bookingTime: '2024-01-16 19:20',
      vehicleAssigned: 'EV-001',
      notes: 'Student ID required'
    },
    { 
      id: 4, 
      bookingId: 'OP-004',
      customerName: 'Night Shift Workers',
      customerEmail: 'hr@factory.com',
      customerPhone: '+1 (555) 321-0987',
      scheduleId: 3,
      scheduleName: 'Evening Off-Peak',
      route: 'City Center to Residential Areas', 
      date: '2024-03-15', 
      time: '21:30',
      seats: 8, 
      baseFare: 160,
      discount: 30, // 25% base + 5% group
      discountAmount: 48,
      finalFare: 112,
      status: 'Confirmed',
      paymentMethod: 'Corporate Account',
      bookingTime: '2024-03-10 14:00',
      vehicleAssigned: 'EV-007',
      notes: 'Shift change transport'
    },
    { 
      id: 5, 
      bookingId: 'OP-005',
      customerName: 'Weekend Travelers',
      customerEmail: 'family@travel.com',
      customerPhone: '+1 (555) 654-3210',
      scheduleId: 4,
      scheduleName: 'Weekend Special',
      route: 'Scenic Route #2', 
      date: '2024-01-20', 
      time: '15:00',
      seats: 4, 
      baseFare: 120,
      discount: 30,
      discountAmount: 36,
      finalFare: 84,
      status: 'Confirmed',
      paymentMethod: 'Credit Card',
      bookingTime: '2024-01-19 09:15',
      vehicleAssigned: 'EV-003',
      notes: 'Family with children'
    },
    { 
      id: 6, 
      bookingId: 'OP-006',
      customerName: 'Festival Visitors',
      customerEmail: 'group@festival.com',
      customerPhone: '+1 (555) 789-0123',
      scheduleId: 5,
      scheduleName: 'Summer Festival Special',
      route: 'Festival Grounds to City Center', 
      date: '2024-07-06', 
      time: '17:30',
      seats: 12, 
      baseFare: 240,
      discount: 40, // 35% base + 5% group
      discountAmount: 96,
      finalFare: 144,
      status: 'Confirmed',
      paymentMethod: 'Bank Transfer',
      bookingTime: '2024-06-20 11:30',
      vehicleAssigned: 'EV-003',
      notes: 'Festival group booking'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [scheduleFilter, setScheduleFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showScheduleList, setShowScheduleList] = useState(false);
  const [viewMode, setViewMode] = useState('bookings'); // 'bookings' or 'schedules'
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
  const [dateRangeType, setDateRangeType] = useState('recurring'); // For new schedule form

  // New booking form state
  const [newBooking, setNewBooking] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    scheduleId: '',
    route: '',
    date: '',
    time: '',
    seats: 1,
    notes: '',
    paymentMethod: 'Credit Card'
  });

  // New schedule form state
  const [newSchedule, setNewSchedule] = useState({
    name: '',
    description: '',
    startTime: '10:00',
    endTime: '12:00',
    discount: 15,
    vehicleType: 'Electric City Bus',
    routes: '',
    daysActive: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    maxCapacity: 40,
    status: 'Active',
    dateRangeType: 'recurring',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0],
    recurringPattern: 'weekly',
    specificDates: []
  });

  const daysOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const vehicleTypes = ['Electric City Bus', 'Electric Coach', 'Electric Minibus', 'Electric Double Decker', 'Electric Sleeper', 'Electric Shuttle'];
  const dateRangeTypes = [
    { value: 'recurring', label: 'Recurring (Daily/Weekly)' },
    { value: 'specific', label: 'Specific Dates' },
    { value: 'custom', label: 'Custom Date Range' }
  ];
  const recurringPatterns = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'custom', label: 'Custom Pattern' }
  ];

  // Apply filters to bookings
  useEffect(() => {
    let result = [...offPeakBookings];

    // Search filter
    if (searchTerm && viewMode === 'bookings') {
      result = result.filter(booking =>
        booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.route.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All' && viewMode === 'bookings') {
      result = result.filter(booking => booking.status === statusFilter);
    }

    // Schedule filter
    if (scheduleFilter !== 'All' && viewMode === 'bookings') {
      result = result.filter(booking => booking.scheduleId === parseInt(scheduleFilter));
    }

    // Date filter
    if (dateFilter && viewMode === 'bookings') {
      result = result.filter(booking => booking.date === dateFilter);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date) - new Date(b.date);
        case 'discount':
          return b.discount - a.discount;
        case 'fare':
          return b.finalFare - a.finalFare;
        case 'seats':
          return b.seats - a.seats;
        case 'customerName':
          return a.customerName.localeCompare(b.customerName);
        default:
          return 0;
      }
    });

    setFilteredBookings(result);
  }, [offPeakBookings, searchTerm, statusFilter, scheduleFilter, dateFilter, sortBy, viewMode]);

  // Apply filters to schedules
  useEffect(() => {
    if (viewMode === 'schedules') {
      let result = [...offPeakSchedules];
      
      if (searchTerm) {
        result = result.filter(schedule =>
          schedule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          schedule.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          schedule.routes.some(route => route.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }
      
      setFilteredSchedules(result);
    }
  }, [offPeakSchedules, searchTerm, viewMode]);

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

  const getScheduleColor = (scheduleId) => {
    const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
    return colors[(scheduleId - 1) % colors.length];
  };

  const getTimeSlot = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getDateRangeText = (schedule) => {
    switch (schedule.dateRangeType) {
      case 'recurring':
        return `📅 ${schedule.startDate} to ${schedule.endDate} (${schedule.recurringPattern})`;
      case 'specific':
        return `📅 Specific dates: ${schedule.specificDates.length} dates`;
      case 'custom':
        return `📅 Custom: ${schedule.startDate} to ${schedule.endDate}`;
      default:
        return '';
    }
  };

  const getDateRangeBadge = (schedule) => {
    const today = new Date();
    const endDate = new Date(schedule.endDate);
    
    if (today > endDate) {
      return { text: 'Expired', color: '#ef4444' };
    }
    
    const daysRemaining = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysRemaining <= 7) {
      return { text: `Ends in ${daysRemaining} days`, color: '#f59e0b' };
    }
    
    if (schedule.dateRangeType === 'specific') {
      return { text: `${schedule.specificDates.length} dates`, color: '#8b5cf6' };
    }
    
    return { text: 'Active', color: '#10b981' };
  };

  const isScheduleActiveOnDate = (schedule, date) => {
    const targetDate = new Date(date);
    const dayName = targetDate.toLocaleDateString('en-US', { weekday: 'long' });
    
    // Check if day is active
    if (!schedule.daysActive.includes(dayName)) {
      return false;
    }
    
    // Check date range based on type
    switch (schedule.dateRangeType) {
      case 'recurring':
        const startDate = new Date(schedule.startDate);
        const endDate = new Date(schedule.endDate);
        return targetDate >= startDate && targetDate <= endDate;
        
      case 'specific':
        return schedule.specificDates.includes(date);
        
      case 'custom':
        const customStart = new Date(schedule.startDate);
        const customEnd = new Date(schedule.endDate);
        return targetDate >= customStart && targetDate <= customEnd;
        
      default:
        return true;
    }
  };

  const calculateDiscount = (scheduleId, seats) => {
    const schedule = offPeakSchedules.find(s => s.id === scheduleId);
    if (!schedule) return 0;
    
    let discount = schedule.discount;
    // Group discount for 10+ seats
    if (seats >= 10) {
      discount += 5;
    }
    return discount;
  };

  const calculateFare = (route, seats, scheduleId) => {
    // Base fare calculation (simplified)
    const baseFarePerSeat = 25; // Base rate
    const routeMultiplier = route.includes('Airport') ? 1.5 : 
                           route.includes('Tourist') ? 1.3 : 1;
    
    const baseFare = baseFarePerSeat * seats * routeMultiplier;
    const discount = calculateDiscount(scheduleId, seats);
    const discountAmount = (baseFare * discount) / 100;
    const finalFare = baseFare - discountAmount;
    
    return {
      baseFare: Math.round(baseFare * 100) / 100,
      discount,
      discountAmount: Math.round(discountAmount * 100) / 100,
      finalFare: Math.round(finalFare * 100) / 100
    };
  };

  const handleCreateBooking = () => {
    const newId = Math.max(...offPeakBookings.map(b => b.id)) + 1;
    const bookingId = `OP-${newId.toString().padStart(3, '0')}`;
    const schedule = offPeakSchedules.find(s => s.id === parseInt(newBooking.scheduleId));
    
    if (!schedule) {
      alert('Please select a valid off-peak schedule');
      return;
    }

    // Check if schedule is active on selected date
    if (!isScheduleActiveOnDate(schedule, newBooking.date)) {
      alert(`This schedule is not active on ${newBooking.date}. Please select a different date or schedule.`);
      return;
    }

    const fareCalculation = calculateFare(newBooking.route, newBooking.seats, parseInt(newBooking.scheduleId));
    
    const bookingToAdd = {
      id: newId,
      bookingId: bookingId,
      customerName: newBooking.customerName,
      customerEmail: newBooking.customerEmail,
      customerPhone: newBooking.customerPhone,
      scheduleId: parseInt(newBooking.scheduleId),
      scheduleName: schedule.name,
      route: newBooking.route,
      date: newBooking.date,
      time: newBooking.time,
      seats: newBooking.seats,
      baseFare: fareCalculation.baseFare,
      discount: fareCalculation.discount,
      discountAmount: fareCalculation.discountAmount,
      finalFare: fareCalculation.finalFare,
      status: 'Pending',
      paymentMethod: newBooking.paymentMethod,
      bookingTime: new Date().toISOString().split('T')[0] + ' ' + 
                  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      vehicleAssigned: 'To be assigned',
      notes: newBooking.notes
    };

    setOffPeakBookings([bookingToAdd, ...offPeakBookings]);
    setShowNewBookingModal(false);
    resetNewBookingForm();
  };

  const resetNewBookingForm = () => {
    setNewBooking({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      scheduleId: '',
      route: '',
      date: '',
      time: '',
      seats: 1,
      notes: '',
      paymentMethod: 'Credit Card'
    });
  };

  const handleCreateSchedule = () => {
    const newId = Math.max(...offPeakSchedules.map(s => s.id)) + 1;
    const routesArray = newSchedule.routes.split(',').map(route => route.trim()).filter(route => route);
    
    const scheduleToAdd = {
      id: newId,
      name: newSchedule.name,
      description: newSchedule.description,
      timeSlot: `${getTimeSlot(newSchedule.startTime)} - ${getTimeSlot(newSchedule.endTime)}`,
      startTime: newSchedule.startTime,
      endTime: newSchedule.endTime,
      discount: newSchedule.discount,
      vehicleType: newSchedule.vehicleType,
      routes: routesArray,
      status: newSchedule.status,
      maxCapacity: newSchedule.maxCapacity,
      availableSeats: newSchedule.maxCapacity,
      daysActive: newSchedule.daysActive,
      dateRangeType: newSchedule.dateRangeType,
      startDate: newSchedule.startDate,
      endDate: newSchedule.endDate,
      recurringPattern: newSchedule.recurringPattern,
      specificDates: newSchedule.specificDates,
      createdDate: new Date().toISOString().split('T')[0]
    };

    setOffPeakSchedules([scheduleToAdd, ...offPeakSchedules]);
    setShowScheduleModal(false);
    resetNewScheduleForm();
  };

  const resetNewScheduleForm = () => {
    setNewSchedule({
      name: '',
      description: '',
      startTime: '10:00',
      endTime: '12:00',
      discount: 15,
      vehicleType: 'Electric City Bus',
      routes: '',
      daysActive: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      maxCapacity: 40,
      status: 'Active',
      dateRangeType: 'recurring',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().split('T')[0],
      recurringPattern: 'weekly',
      specificDates: []
    });
    setDateRangeType('recurring');
  };

  const handleDeleteBooking = (id) => {
    if (window.confirm('Are you sure you want to delete this off-peak booking?')) {
      setOffPeakBookings(offPeakBookings.filter(booking => booking.id !== id));
    }
  };

  const handleDeleteSchedule = (id) => {
    if (window.confirm('Are you sure you want to delete this off-peak schedule? This will affect all associated bookings.')) {
      setOffPeakSchedules(offPeakSchedules.filter(schedule => schedule.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setOffPeakBookings(offPeakBookings.map(booking =>
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
  };

  const exportToCSV = () => {
    const headers = viewMode === 'bookings' 
      ? ['Booking ID', 'Customer', 'Schedule', 'Route', 'Date', 'Time', 'Seats', 'Base Fare', 'Discount %', 'Discount Amount', 'Final Fare', 'Status', 'Payment Method', 'Booking Time']
      : ['Schedule ID', 'Schedule Name', 'Description', 'Time Slot', 'Discount %', 'Vehicle Type', 'Routes', 'Date Range Type', 'Start Date', 'End Date', 'Recurring Pattern', 'Specific Dates', 'Max Capacity', 'Days Active', 'Status', 'Created Date'];
    
    const csvData = viewMode === 'bookings'
      ? [
          headers.join(','),
          ...filteredBookings.map(booking => [
            booking.bookingId,
            `"${booking.customerName}"`,
            `"${booking.scheduleName}"`,
            `"${booking.route}"`,
            booking.date,
            booking.time,
            booking.seats,
            booking.baseFare,
            booking.discount + '%',
            booking.discountAmount,
            booking.finalFare,
            booking.status,
            booking.paymentMethod,
            `"${booking.bookingTime}"`
          ].join(','))
        ]
      : [
          headers.join(','),
          ...filteredSchedules.map(schedule => [
            schedule.id,
            `"${schedule.name}"`,
            `"${schedule.description}"`,
            `"${schedule.timeSlot}"`,
            schedule.discount + '%',
            `"${schedule.vehicleType}"`,
            `"${schedule.routes.join(', ')}"`,
            schedule.dateRangeType,
            schedule.startDate,
            schedule.endDate,
            schedule.recurringPattern,
            `"${schedule.specificDates.join(', ')}"`,
            schedule.maxCapacity,
            `"${schedule.daysActive.join(', ')}"`,
            schedule.status,
            schedule.createdDate
          ].join(','))
        ];

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = viewMode === 'bookings' 
      ? `offpeak_bookings_${new Date().toISOString().split('T')[0]}.csv`
      : `offpeak_schedules_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getStats = () => {
    const totalBookings = offPeakBookings.length;
    const confirmedBookings = offPeakBookings.filter(b => b.status === 'Confirmed').length;
    const totalDiscountGiven = offPeakBookings.reduce((sum, b) => sum + b.discountAmount, 0);
    const totalRevenue = offPeakBookings.reduce((sum, b) => sum + b.finalFare, 0);
    const averageDiscount = offPeakBookings.length > 0 
      ? offPeakBookings.reduce((sum, b) => sum + b.discount, 0) / offPeakBookings.length 
      : 0;
    const totalSeats = offPeakBookings.reduce((sum, b) => sum + b.seats, 0);

    return {
      totalBookings,
      confirmedBookings,
      totalDiscountGiven: totalDiscountGiven.toFixed(2),
      totalRevenue: totalRevenue.toFixed(2),
      averageDiscount: averageDiscount.toFixed(1),
      totalSeats
    };
  };

  const getScheduleStats = () => {
    const totalSchedules = offPeakSchedules.length;
    const activeSchedules = offPeakSchedules.filter(s => s.status === 'Active').length;
    const totalCapacity = offPeakSchedules.reduce((sum, s) => sum + s.maxCapacity, 0);
    const averageDiscount = offPeakSchedules.length > 0 
      ? offPeakSchedules.reduce((sum, s) => sum + s.discount, 0) / offPeakSchedules.length 
      : 0;
    const totalRoutes = offPeakSchedules.reduce((sum, s) => sum + s.routes.length, 0);
    const recurringSchedules = offPeakSchedules.filter(s => s.dateRangeType === 'recurring').length;
    const specificDateSchedules = offPeakSchedules.filter(s => s.dateRangeType === 'specific').length;

    return {
      totalSchedules,
      activeSchedules,
      totalCapacity,
      averageDiscount: averageDiscount.toFixed(1),
      totalRoutes,
      recurringSchedules,
      specificDateSchedules
    };
  };

  // Get available schedules for a specific date
  const getAvailableSchedulesForDate = (date) => {
    return offPeakSchedules.filter(schedule => 
      schedule.status === 'Active' && isScheduleActiveOnDate(schedule, date)
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ marginBottom: '5px' }}>Off-Peak Bookings</h1>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>
            Manage discounted bookings during off-peak hours with date-based scheduling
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
            onClick={() => setShowScheduleModal(true)}
            style={{ 
              backgroundColor: '#8b5cf6',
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
            📅 New Schedule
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
            ➕ New Booking
          </button>
        </div>
      </div>

      {/* Toggle View Mode */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ display: 'flex', gap: '0' }}>
          <button 
            onClick={() => setViewMode('bookings')}
            style={{ 
              backgroundColor: viewMode === 'bookings' ? '#3b82f6' : '#e5e7eb',
              color: viewMode === 'bookings' ? 'white' : '#374151',
              padding: '10px 20px',
              border: 'none',
              borderRight: 'none',
              borderTopLeftRadius: '8px',
              borderBottomLeftRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Bookings ({offPeakBookings.length})
          </button>
          <button 
            onClick={() => setViewMode('schedules')}
            style={{ 
              backgroundColor: viewMode === 'schedules' ? '#3b82f6' : '#e5e7eb',
              color: viewMode === 'schedules' ? 'white' : '#374151',
              padding: '10px 20px',
              border: 'none',
              borderTopRightRadius: '8px',
              borderBottomRightRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Schedules ({offPeakSchedules.length})
          </button>
        </div>
        <button 
          onClick={() => setShowScheduleList(!showScheduleList)}
          style={{ 
            backgroundColor: showScheduleList ? '#f59e0b' : '#6b7280',
            color: 'white',
            padding: '8px 16px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          {showScheduleList ? '📋 Hide Schedules' : '📋 Show Schedules'}
        </button>
      </div>

      {/* Schedule List Overview */}
      {showScheduleList && (
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '10px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <h3 style={{ marginBottom: '15px' }}>Active Off-Peak Schedules</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '15px' }}>
            {offPeakSchedules.filter(s => s.status === 'Active').map(schedule => {
              const dateRangeBadge = getDateRangeBadge(schedule);
              
              return (
                <div 
                  key={schedule.id}
                  style={{ 
                    backgroundColor: '#f8fafc',
                    padding: '15px',
                    borderRadius: '8px',
                    border: `2px solid ${getScheduleColor(schedule.id)}`,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    ':hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }
                  }}
                  onClick={() => {
                    setSelectedSchedule(schedule);
                    setShowScheduleModal(true);
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h4 style={{ margin: 0, color: getScheduleColor(schedule.id) }}>{schedule.name}</h4>
                    <div style={{ 
                      backgroundColor: getScheduleColor(schedule.id),
                      color: 'white',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {schedule.discount}% OFF
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '10px' }}>
                    {schedule.description}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                    ⏰ {schedule.timeSlot}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                    {getDateRangeText(schedule)}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                    🚌 {schedule.vehicleType} • 👥 {schedule.availableSeats}/{schedule.maxCapacity} seats
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                    📍 {schedule.routes.length} routes • 📅 {schedule.daysActive.join(', ')}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                    <div style={{ 
                      fontSize: '11px', 
                      fontWeight: 'bold',
                      backgroundColor: dateRangeBadge.color,
                      color: 'white',
                      padding: '2px 8px',
                      borderRadius: '10px'
                    }}>
                      {dateRangeBadge.text}
                    </div>
                    <div style={{ fontSize: '11px', color: '#6b7280' }}>
                      Type: {schedule.dateRangeType}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Stats Cards - Dynamic based on view mode */}
      {viewMode === 'bookings' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Bookings</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
              {getStats().totalBookings}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              {getStats().confirmedBookings} confirmed
            </div>
          </div>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Discount Given</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
              ${getStats().totalDiscountGiven}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              Avg: {getStats().averageDiscount}% discount
            </div>
          </div>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Revenue</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6', margin: 0 }}>
              ${getStats().totalRevenue}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              {getStats().totalSeats} seats booked
            </div>
          </div>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Active Schedules</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', margin: 0 }}>
              {getScheduleStats().activeSchedules}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              {getScheduleStats().totalRoutes} routes available
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Schedules</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
              {getScheduleStats().totalSchedules}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              {getScheduleStats().activeSchedules} active
            </div>
          </div>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Average Discount</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
              {getScheduleStats().averageDiscount}%
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              Across all schedules
            </div>
          </div>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Schedule Types</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6', margin: 0 }}>
              {getScheduleStats().recurringSchedules}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              Recurring • {getScheduleStats().specificDateSchedules} Specific
            </div>
          </div>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Routes</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', margin: 0 }}>
              {getScheduleStats().totalRoutes}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
              Routes across schedules
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>
              {viewMode === 'bookings' ? 'Search Bookings' : 'Search Schedules'}
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px 8px 35px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder={viewMode === 'bookings' ? "Search by customer, booking ID, route..." : "Search by schedule name, route..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }}>🔍</span>
            </div>
          </div>
          
          {viewMode === 'bookings' && (
            <>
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
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Schedule Filter</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={scheduleFilter}
                  onChange={(e) => setScheduleFilter(e.target.value)}
                >
                  <option value="All">All Schedules</option>
                  {offPeakSchedules.map(schedule => (
                    <option key={schedule.id} value={schedule.id}>
                      {schedule.name} ({schedule.discount}%)
                    </option>
                  ))}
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
            </>
          )}

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Sort By</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {viewMode === 'bookings' ? (
                <>
                  <option value="date">Date (Oldest First)</option>
                  <option value="discount">Discount (High to Low)</option>
                  <option value="fare">Fare (High to Low)</option>
                  <option value="seats">Seats (High to Low)</option>
                  <option value="customerName">Customer Name (A-Z)</option>
                </>
              ) : (
                <>
                  <option value="discount">Discount (High to Low)</option>
                  <option value="name">Schedule Name (A-Z)</option>
                  <option value="capacity">Capacity (High to Low)</option>
                  <option value="startDate">Start Date (Newest First)</option>
                </>
              )}
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          {viewMode === 'bookings' ? (
            <>
              Showing {filteredBookings.length} of {offPeakBookings.length} off-peak bookings
              {searchTerm && ` • Search: "${searchTerm}"`}
              {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
              {scheduleFilter !== 'All' && ` • Schedule: ${offPeakSchedules.find(s => s.id === parseInt(scheduleFilter))?.name}`}
              {dateFilter && ` • Date: ${dateFilter}`}
            </>
          ) : (
            <>
              Showing {filteredSchedules.length} of {offPeakSchedules.length} off-peak schedules
              {searchTerm && ` • Search: "${searchTerm}"`}
            </>
          )}
        </div>
      </div>

      {/* Bookings Table View */}
      {viewMode === 'bookings' && (
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Booking Details</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Schedule & Route</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Date & Time</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Fare Details</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id} style={{ transition: 'background-color 0.3s', ':hover': { backgroundColor: '#f9fafb' } }}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <strong style={{ color: '#3b82f6' }}>{booking.bookingId}</strong>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        👤 {booking.customerName}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        📧 {booking.customerEmail}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ fontWeight: '500', color: getScheduleColor(booking.scheduleId) }}>
                        {booking.scheduleName}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        🛣️ {booking.route}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        👥 {booking.seats} seat{booking.seats !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ fontWeight: '500' }}>📅 {booking.date}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        ⏰ {getTimeSlot(booking.time)}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Booked: {booking.bookingTime}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Base Fare</div>
                      <div style={{ fontSize: '14px', fontWeight: '500', textDecoration: 'line-through', color: '#9ca3af' }}>
                        ${booking.baseFare}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Discount: <span style={{ color: '#10b981', fontWeight: 'bold' }}>-{booking.discount}%</span>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#059669', marginTop: '5px' }}>
                        ${booking.finalFare}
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
                      💳 {booking.paymentMethod}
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
                        onClick={() => handleStatusChange(booking.id, 'Confirmed')}
                        style={{ 
                          backgroundColor: '#10b981',
                          color: 'white',
                          padding: '8px',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                        disabled={booking.status === 'Confirmed'}
                      >
                        Confirm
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
                          fontSize: '12px'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Schedules Table View */}
      {viewMode === 'schedules' && (
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Schedule Details</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Timing & Discount</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Date Range</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Vehicle & Routes</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchedules.map((schedule) => {
                const dateRangeBadge = getDateRangeBadge(schedule);
                
                return (
                  <tr key={schedule.id} style={{ transition: 'background-color 0.3s', ':hover': { backgroundColor: '#f9fafb' } }}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <strong style={{ color: getScheduleColor(schedule.id) }}>{schedule.name}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {schedule.description}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                          🚌 {schedule.vehicleType} • 👥 {schedule.availableSeats}/{schedule.maxCapacity} seats
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                          📅 {schedule.daysActive.join(', ')}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <div style={{ fontWeight: '500' }}>⏰ {schedule.timeSlot}</div>
                        <div style={{ 
                          backgroundColor: getScheduleColor(schedule.id),
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '10px',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          display: 'inline-block',
                          marginTop: '5px'
                        }}>
                          {schedule.discount}% DISCOUNT
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                          Status: <span style={{ color: schedule.status === 'Active' ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
                            {schedule.status}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>Type: {schedule.dateRangeType}</div>
                        {schedule.dateRangeType === 'recurring' ? (
                          <>
                            <div style={{ fontSize: '14px', fontWeight: '500' }}>📅 {schedule.startDate} to {schedule.endDate}</div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>Pattern: {schedule.recurringPattern}</div>
                          </>
                        ) : schedule.dateRangeType === 'specific' ? (
                          <>
                            <div style={{ fontSize: '14px', fontWeight: '500' }}>📅 {schedule.specificDates.length} specific dates</div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>
                              First: {schedule.specificDates[0]} • Last: {schedule.specificDates[schedule.specificDates.length - 1]}
                            </div>
                          </>
                        ) : (
                          <>
                            <div style={{ fontSize: '14px', fontWeight: '500' }}>📅 {schedule.startDate} to {schedule.endDate}</div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>Custom date range</div>
                          </>
                        )}
                        <div style={{ 
                          fontSize: '12px', 
                          fontWeight: 'bold',
                          backgroundColor: dateRangeBadge.color,
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '10px',
                          display: 'inline-block',
                          marginTop: '5px'
                        }}>
                          {dateRangeBadge.text}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          Routes ({schedule.routes.length}):
                        </div>
                        <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '2px' }}>
                          {schedule.routes.slice(0, 2).join(', ')}
                          {schedule.routes.length > 2 && ` +${schedule.routes.length - 2} more`}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '10px' }}>
                          Created: {schedule.createdDate}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <button 
                          onClick={() => {
                            setSelectedSchedule(schedule);
                            setShowScheduleModal(true);
                          }}
                          style={{ 
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            padding: '8px',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => {
                            const newStatus = schedule.status === 'Active' ? 'Inactive' : 'Active';
                            setOffPeakSchedules(offPeakSchedules.map(s => 
                              s.id === schedule.id ? { ...s, status: newStatus } : s
                            ));
                          }}
                          style={{ 
                            backgroundColor: schedule.status === 'Active' ? '#f59e0b' : '#10b981',
                            color: 'white',
                            padding: '8px',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          {schedule.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                        <button 
                          onClick={() => handleDeleteSchedule(schedule.id)}
                          style={{ 
                            backgroundColor: '#ef4444',
                            color: 'white',
                            padding: '8px',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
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
                    {selectedBooking.bookingId}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Schedule</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: getScheduleColor(selectedBooking.scheduleId) }}>
                    {selectedBooking.scheduleName}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Booking Time</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.bookingTime}</div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Customer Information</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Customer Name</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.customerName}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Contact Details</div>
                  <div style={{ fontSize: '14px' }}>📧 {selectedBooking.customerEmail}</div>
                  <div style={{ fontSize: '14px' }}>📞 {selectedBooking.customerPhone}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Payment Method</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedBooking.paymentMethod}</div>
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
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Time</div>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>{getTimeSlot(selectedBooking.time)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Vehicle</div>
                    <div style={{ fontSize: '16px', fontWeight: '500' }}>{selectedBooking.vehicleAssigned}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Fare Breakdown</h4>
              <div style={{ backgroundColor: '#f0f9ff', padding: '15px', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Base Fare</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>${selectedBooking.baseFare}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Discount</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#10b981' }}>-{selectedBooking.discount}%</div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>(${selectedBooking.discountAmount})</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Final Fare</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>${selectedBooking.finalFare}</div>
                  </div>
                </div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: '10px' }}>
                  {selectedBooking.seats} seat{selectedBooking.seats !== 1 ? 's' : ''} • Off-peak booking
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
                onClick={() => handleStatusChange(selectedBooking.id, 'Confirmed')}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                disabled={selectedBooking.status === 'Confirmed'}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Booking Modal */}
      {showNewBookingModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>New Off-Peak Booking</h2>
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
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Date *</label>
              <input
                type="date"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={newBooking.date}
                onChange={(e) => {
                  const selectedDate = e.target.value;
                  setNewBooking({...newBooking, date: selectedDate});
                  // Clear schedule selection if date changes
                  if (newBooking.scheduleId) {
                    const schedule = offPeakSchedules.find(s => s.id === parseInt(newBooking.scheduleId));
                    if (schedule && !isScheduleActiveOnDate(schedule, selectedDate)) {
                      setNewBooking(prev => ({...prev, scheduleId: '', route: ''}));
                    }
                  }
                }}
              />
            </div>
            
            {newBooking.date && (
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Off-Peak Schedule *</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.scheduleId}
                  onChange={(e) => {
                    const scheduleId = e.target.value;
                    const schedule = offPeakSchedules.find(s => s.id === parseInt(scheduleId));
                    setNewBooking({...newBooking, scheduleId: scheduleId});
                    // Auto-populate routes if schedule is selected
                    if (schedule && schedule.routes.length > 0) {
                      setNewBooking(prev => ({...prev, route: schedule.routes[0]}));
                    }
                  }}
                >
                  <option value="">Select a schedule</option>
                  {getAvailableSchedulesForDate(newBooking.date).map(schedule => (
                    <option key={schedule.id} value={schedule.id}>
                      {schedule.name} ({schedule.timeSlot}) - {schedule.discount}% off
                    </option>
                  ))}
                </select>
                {newBooking.date && getAvailableSchedulesForDate(newBooking.date).length === 0 && (
                  <div style={{ fontSize: '12px', color: '#ef4444', marginTop: '5px' }}>
                    No active off-peak schedules available for this date
                  </div>
                )}
              </div>
            )}
            
            {newBooking.scheduleId && (
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Route *</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.route}
                  onChange={(e) => setNewBooking({...newBooking, route: e.target.value})}
                >
                  <option value="">Select a route</option>
                  {offPeakSchedules.find(s => s.id === parseInt(newBooking.scheduleId))?.routes.map((route, index) => (
                    <option key={index} value={route}>{route}</option>
                  ))}
                </select>
              </div>
            )}
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Time *</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.time}
                  onChange={(e) => setNewBooking({...newBooking, time: e.target.value})}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Seats *</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={newBooking.seats}
                  onChange={(e) => setNewBooking({...newBooking, seats: parseInt(e.target.value) || 1})}
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Payment Method</label>
              <select
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={newBooking.paymentMethod}
                onChange={(e) => setNewBooking({...newBooking, paymentMethod: e.target.value})}
              >
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
                <option value="Pending">Pending</option>
              </select>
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
            
            {newBooking.scheduleId && newBooking.route && newBooking.seats && (
              <div style={{ 
                backgroundColor: '#f0f9ff',
                padding: '15px',
                borderRadius: '6px',
                marginBottom: '20px',
                border: '1px solid #bae6fd'
              }}>
                <div style={{ fontWeight: 'bold', color: '#0369a1', marginBottom: '5px' }}>💰 Price Calculation</div>
                <div style={{ fontSize: '14px', color: '#475569' }}>
                  <div>Schedule: {offPeakSchedules.find(s => s.id === parseInt(newBooking.scheduleId))?.name}</div>
                  <div>Base Fare: ${calculateFare(newBooking.route, newBooking.seats, parseInt(newBooking.scheduleId)).baseFare}</div>
                  <div>Discount: {calculateDiscount(parseInt(newBooking.scheduleId), newBooking.seats)}%</div>
                  <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#059669', marginTop: '5px' }}>
                    Final Price: ${calculateFare(newBooking.route, newBooking.seats, parseInt(newBooking.scheduleId)).finalFare}
                  </div>
                </div>
              </div>
            )}
            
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
                disabled={!newBooking.customerName || !newBooking.customerEmail || !newBooking.customerPhone || !newBooking.scheduleId || !newBooking.route || !newBooking.date || !newBooking.time}
              >
                Create Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal (Create/Edit) */}
      {showScheduleModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '700px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>
                {selectedSchedule ? `Edit Schedule: ${selectedSchedule.name}` : 'New Off-Peak Schedule'}
              </h2>
              <button 
                onClick={() => {
                  setShowScheduleModal(false);
                  setSelectedSchedule(null);
                  resetNewScheduleForm();
                }}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Schedule Name *</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="e.g., Morning Off-Peak"
                value={selectedSchedule ? selectedSchedule.name : newSchedule.name}
                onChange={(e) => selectedSchedule 
                  ? setSelectedSchedule({...selectedSchedule, name: e.target.value})
                  : setNewSchedule({...newSchedule, name: e.target.value})
                }
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Description</label>
              <input
                type="text"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                placeholder="e.g., Late morning discount hours"
                value={selectedSchedule ? selectedSchedule.description : newSchedule.description}
                onChange={(e) => selectedSchedule 
                  ? setSelectedSchedule({...selectedSchedule, description: e.target.value})
                  : setNewSchedule({...newSchedule, description: e.target.value})
                }
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Start Time *</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedSchedule ? selectedSchedule.startTime : newSchedule.startTime}
                  onChange={(e) => selectedSchedule 
                    ? setSelectedSchedule({...selectedSchedule, startTime: e.target.value})
                    : setNewSchedule({...newSchedule, startTime: e.target.value})
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>End Time *</label>
                <input
                  type="time"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedSchedule ? selectedSchedule.endTime : newSchedule.endTime}
                  onChange={(e) => selectedSchedule 
                    ? setSelectedSchedule({...selectedSchedule, endTime: e.target.value})
                    : setNewSchedule({...newSchedule, endTime: e.target.value})
                  }
                />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Discount (%) *</label>
                <input
                  type="number"
                  min="5"
                  max="50"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedSchedule ? selectedSchedule.discount : newSchedule.discount}
                  onChange={(e) => {
                    const value = Math.min(50, Math.max(5, parseInt(e.target.value) || 15));
                    if (selectedSchedule) {
                      setSelectedSchedule({...selectedSchedule, discount: value});
                    } else {
                      setNewSchedule({...newSchedule, discount: value});
                    }
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Vehicle Type *</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedSchedule ? selectedSchedule.vehicleType : newSchedule.vehicleType}
                  onChange={(e) => selectedSchedule 
                    ? setSelectedSchedule({...selectedSchedule, vehicleType: e.target.value})
                    : setNewSchedule({...newSchedule, vehicleType: e.target.value})
                  }
                >
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Routes *</label>
              <textarea
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '60px' }}
                placeholder="Enter routes separated by commas (e.g., Downtown to TechPark, Campus to Mall)"
                value={selectedSchedule ? selectedSchedule.routes.join(', ') : newSchedule.routes}
                onChange={(e) => selectedSchedule 
                  ? setSelectedSchedule({...selectedSchedule, routes: e.target.value.split(',').map(r => r.trim()).filter(r => r)})
                  : setNewSchedule({...newSchedule, routes: e.target.value})
                }
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Date Range Type *</label>
              <div style={{ display: 'flex', gap: '15px' }}>
                {dateRangeTypes.map(type => (
                  <label key={type.value} style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="dateRangeType"
                      value={type.value}
                      checked={
                        selectedSchedule 
                          ? selectedSchedule.dateRangeType === type.value
                          : (selectedSchedule ? selectedSchedule.dateRangeType : newSchedule.dateRangeType) === type.value
                      }
                      onChange={(e) => {
                        if (selectedSchedule) {
                          setSelectedSchedule({...selectedSchedule, dateRangeType: e.target.value});
                        } else {
                          setNewSchedule({...newSchedule, dateRangeType: e.target.value});
                          setDateRangeType(e.target.value);
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    />
                    <span style={{ fontSize: '14px' }}>{type.label}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Date Range Fields Based on Type */}
            {(selectedSchedule ? selectedSchedule.dateRangeType : newSchedule.dateRangeType) === 'recurring' && (
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Start Date *</label>
                    <input
                      type="date"
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                      value={selectedSchedule ? selectedSchedule.startDate : newSchedule.startDate}
                      onChange={(e) => selectedSchedule 
                        ? setSelectedSchedule({...selectedSchedule, startDate: e.target.value})
                        : setNewSchedule({...newSchedule, startDate: e.target.value})
                      }
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>End Date *</label>
                    <input
                      type="date"
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                      value={selectedSchedule ? selectedSchedule.endDate : newSchedule.endDate}
                      onChange={(e) => selectedSchedule 
                        ? setSelectedSchedule({...selectedSchedule, endDate: e.target.value})
                        : setNewSchedule({...newSchedule, endDate: e.target.value})
                      }
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Recurring Pattern *</label>
                  <select
                    style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                    value={selectedSchedule ? selectedSchedule.recurringPattern : newSchedule.recurringPattern}
                    onChange={(e) => selectedSchedule 
                      ? setSelectedSchedule({...selectedSchedule, recurringPattern: e.target.value})
                      : setNewSchedule({...newSchedule, recurringPattern: e.target.value})
                    }
                  >
                    {recurringPatterns.map(pattern => (
                      <option key={pattern.value} value={pattern.value}>{pattern.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
            
            {(selectedSchedule ? selectedSchedule.dateRangeType : newSchedule.dateRangeType) === 'specific' && (
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Specific Dates *</label>
                <textarea
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '80px' }}
                  placeholder="Enter specific dates separated by commas (YYYY-MM-DD format)"
                  value={selectedSchedule ? selectedSchedule.specificDates.join(', ') : newSchedule.specificDates.join(', ')}
                  onChange={(e) => {
                    const dates = e.target.value.split(',').map(d => d.trim()).filter(d => d);
                    if (selectedSchedule) {
                      setSelectedSchedule({...selectedSchedule, specificDates: dates});
                    } else {
                      setNewSchedule({...newSchedule, specificDates: dates});
                    }
                  }}
                />
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                  Format: YYYY-MM-DD, YYYY-MM-DD, YYYY-MM-DD
                </div>
              </div>
            )}
            
            {(selectedSchedule ? selectedSchedule.dateRangeType : newSchedule.dateRangeType) === 'custom' && (
              <div style={{ marginBottom: '15px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Start Date *</label>
                    <input
                      type="date"
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                      value={selectedSchedule ? selectedSchedule.startDate : newSchedule.startDate}
                      onChange={(e) => selectedSchedule 
                        ? setSelectedSchedule({...selectedSchedule, startDate: e.target.value})
                        : setNewSchedule({...newSchedule, startDate: e.target.value})
                      }
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>End Date *</label>
                    <input
                      type="date"
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                      value={selectedSchedule ? selectedSchedule.endDate : newSchedule.endDate}
                      onChange={(e) => selectedSchedule 
                        ? setSelectedSchedule({...selectedSchedule, endDate: e.target.value})
                        : setNewSchedule({...newSchedule, endDate: e.target.value})
                      }
                    />
                  </div>
                </div>
              </div>
            )}
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Days Active *</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {daysOptions.map(day => (
                  <label key={day} style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={
                        selectedSchedule 
                          ? selectedSchedule.daysActive.includes(day)
                          : newSchedule.daysActive.includes(day)
                      }
                      onChange={(e) => {
                        const isChecked = e.target.checked;
                        if (selectedSchedule) {
                          const newDays = isChecked 
                            ? [...selectedSchedule.daysActive, day]
                            : selectedSchedule.daysActive.filter(d => d !== day);
                          setSelectedSchedule({...selectedSchedule, daysActive: newDays});
                        } else {
                          const newDays = isChecked 
                            ? [...newSchedule.daysActive, day]
                            : newSchedule.daysActive.filter(d => d !== day);
                          setNewSchedule({...newSchedule, daysActive: newDays});
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    />
                    <span style={{ fontSize: '14px' }}>{day}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Max Capacity *</label>
                <input
                  type="number"
                  min="10"
                  max="100"
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedSchedule ? selectedSchedule.maxCapacity : newSchedule.maxCapacity}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 40;
                    if (selectedSchedule) {
                      setSelectedSchedule({...selectedSchedule, maxCapacity: value});
                    } else {
                      setNewSchedule({...newSchedule, maxCapacity: value});
                    }
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Status</label>
                <select
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                  value={selectedSchedule ? selectedSchedule.status : newSchedule.status}
                  onChange={(e) => selectedSchedule 
                    ? setSelectedSchedule({...selectedSchedule, status: e.target.value})
                    : setNewSchedule({...newSchedule, status: e.target.value})
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => {
                  setShowScheduleModal(false);
                  setSelectedSchedule(null);
                  resetNewScheduleForm();
                }}
                style={{ backgroundColor: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (selectedSchedule) {
                    // Update existing schedule
                    const updatedSchedules = offPeakSchedules.map(s => 
                      s.id === selectedSchedule.id ? selectedSchedule : s
                    );
                    setOffPeakSchedules(updatedSchedules);
                    setSelectedSchedule(null);
                  } else {
                    // Create new schedule
                    handleCreateSchedule();
                  }
                  setShowScheduleModal(false);
                }}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                {selectedSchedule ? 'Update Schedule' : 'Create Schedule'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OffPeak;