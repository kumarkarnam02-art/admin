import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Schedule = () => {
  // Available routes
  const availableRoutes = [
    { id: 1, from: 'New York', to: 'Boston', distance: '340km', stops: 4, fare: '$45' },
    { id: 2, from: 'Los Angeles', to: 'San Francisco', distance: '560km', stops: 6, fare: '$65' },
    { id: 3, from: 'Chicago', to: 'Detroit', distance: '280km', stops: 3, fare: '$35' },
    { id: 4, from: 'Miami', to: 'Orlando', distance: '320km', stops: 5, fare: '$40' },
    { id: 5, from: 'Seattle', to: 'Portland', distance: '280km', stops: 4, fare: '$38' },
    { id: 6, from: 'Dallas', to: 'Houston', distance: '380km', stops: 5, fare: '$50' },
  ];

  // Available vehicles
  const availableVehicles = [
    { id: 'EV-001', model: 'BYD K9M', capacity: 50, type: 'electric_citybus' },
    { id: 'EV-002', model: 'Yutong E12', capacity: 45, type: 'electric_coach' },
    { id: 'EV-003', model: 'Proterra ZX5', capacity: 60, type: 'electric_sleeper' },
    { id: 'EV-004', model: 'VDL Citea SLF-120', capacity: 40, type: 'electric_minibus' },
    { id: 'EV-005', model: 'Solaris Urbino 12', capacity: 55, type: 'electric_citybus' },
  ];

  // Available drivers
  const availableDrivers = [
    { id: 1, name: 'Robert Chen', license: 'DL-2023-001', rating: 4.8 },
    { id: 2, name: 'Maria Garcia', license: 'DL-2023-002', rating: 4.9 },
    { id: 3, name: 'James Wilson', license: 'DL-2023-003', rating: 4.5 },
    { id: 4, name: 'Sarah Johnson', license: 'DL-2023-004', rating: 4.7 },
    { id: 5, name: 'Michael Brown', license: 'DL-2023-005', rating: 4.3 },
  ];

  // Frequency options
  const frequencyOptions = [
    { value: 'daily', label: 'Daily', description: 'Every day' },
    { value: 'weekdays', label: 'Weekdays', description: 'Monday to Friday' },
    { value: 'weekends', label: 'Weekends', description: 'Saturday and Sunday' },
    { value: 'weekly', label: 'Weekly', description: 'Specific day each week' },
    { value: 'biweekly', label: 'Bi-weekly', description: 'Every two weeks' },
    { value: 'monthly', label: 'Monthly', description: 'Specific day each month' },
    { value: 'custom', label: 'Custom', description: 'Custom pattern' },
  ];

  // Days of week for custom scheduling
  const daysOfWeek = [
    { id: 0, label: 'Sunday', short: 'Sun' },
    { id: 1, label: 'Monday', short: 'Mon' },
    { id: 2, label: 'Tuesday', short: 'Tue' },
    { id: 3, label: 'Wednesday', short: 'Wed' },
    { id: 4, label: 'Thursday', short: 'Thu' },
    { id: 5, label: 'Friday', short: 'Fri' },
    { id: 6, label: 'Saturday', short: 'Sat' },
  ];

  // Initial schedules with detailed information
  const initialSchedules = [
    {
      id: 1,
      routeId: 1,
      vehicleId: 'EV-001',
      driverId: 1,
      departure: '08:00',
      arrival: '12:00',
      frequency: 'daily',
      customDays: [],
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      capacity: 50,
      bookedSeats: 32,
      duration: '4h 00m',
      lastTrip: '2024-01-14',
      nextTrip: '2024-01-15',
      onTimePerformance: 95.2
    },
    {
      id: 2,
      routeId: 2,
      vehicleId: 'EV-002',
      driverId: 2,
      departure: '10:00',
      arrival: '14:00',
      frequency: 'weekdays',
      customDays: [1, 2, 3, 4, 5],
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      capacity: 45,
      bookedSeats: 28,
      duration: '4h 00m',
      lastTrip: '2024-01-12',
      nextTrip: '2024-01-15',
      onTimePerformance: 97.5
    },
    {
      id: 3,
      routeId: 3,
      vehicleId: 'EV-003',
      driverId: 3,
      departure: '14:00',
      arrival: '18:00',
      frequency: 'weekends',
      customDays: [0, 6],
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      capacity: 60,
      bookedSeats: 45,
      duration: '4h 00m',
      lastTrip: '2024-01-14',
      nextTrip: '2024-01-20',
      onTimePerformance: 92.8
    },
    {
      id: 4,
      routeId: 4,
      vehicleId: 'EV-004',
      driverId: 4,
      departure: '06:00',
      arrival: '09:00',
      frequency: 'weekdays',
      customDays: [1, 2, 3, 4, 5],
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      capacity: 40,
      bookedSeats: 35,
      duration: '3h 00m',
      lastTrip: '2024-01-12',
      nextTrip: '2024-01-15',
      onTimePerformance: 98.1
    },
    {
      id: 5,
      routeId: 5,
      vehicleId: 'EV-005',
      driverId: 5,
      departure: '16:00',
      arrival: '20:00',
      frequency: 'weekly',
      customDays: [2], // Wednesday
      status: 'Suspended',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      capacity: 55,
      bookedSeats: 0,
      duration: '4h 00m',
      lastTrip: '2024-01-10',
      nextTrip: '2024-01-17',
      onTimePerformance: 91.3
    },
    {
      id: 6,
      routeId: 6,
      vehicleId: 'EV-001',
      driverId: 1,
      departure: '12:00',
      arrival: '16:00',
      frequency: 'daily',
      customDays: [],
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      capacity: 50,
      bookedSeats: 38,
      duration: '4h 00m',
      lastTrip: '2024-01-14',
      nextTrip: '2024-01-15',
      onTimePerformance: 96.7
    },
  ];

  const [schedules, setSchedules] = useState(initialSchedules);
  const [filteredSchedules, setFilteredSchedules] = useState(initialSchedules);
  const [showForm, setShowForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [routeFilter, setRouteFilter] = useState('All');
  const [frequencyFilter, setFrequencyFilter] = useState('All');
  const [view, setView] = useState('list'); // 'list', 'calendar', 'timeline'
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showRecurringModal, setShowRecurringModal] = useState(false);
  const [sortBy, setSortBy] = useState('nextTrip');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [scheduleToDelete, setScheduleToDelete] = useState(null);
  const [formData, setFormData] = useState({
    routeId: '',
    vehicleId: '',
    driverId: '',
    departure: '08:00',
    arrival: '12:00',
    frequency: 'daily',
    customDays: [],
    status: 'Active',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    capacity: '',
    notes: ''
  });

  // Helper functions
  const getRouteById = (id) => availableRoutes.find(r => r.id === id);
  const getVehicleById = (id) => availableVehicles.find(v => v.id === id);
  const getDriverById = (id) => availableDrivers.find(d => d.id === id);
  const getFrequencyByValue = (value) => frequencyOptions.find(f => f.value === value);

  // Calculate duration between departure and arrival
  const calculateDuration = (departure, arrival) => {
    const [depHours, depMinutes] = departure.split(':').map(Number);
    const [arrHours, arrMinutes] = arrival.split(':').map(Number);
    
    let hours = arrHours - depHours;
    let minutes = arrMinutes - depMinutes;
    
    if (minutes < 0) {
      hours -= 1;
      minutes += 60;
    }
    
    if (hours < 0) {
      hours += 24; // Handle overnight trips
    }
    
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  };

  // Check if schedule occurs on a specific date
  const isScheduleOnDate = (schedule, date) => {
    const checkDate = new Date(date);
    const startDate = new Date(schedule.startDate);
    const endDate = new Date(schedule.endDate);
    
    // Check if date is within schedule range
    if (checkDate < startDate || checkDate > endDate) return false;
    
    // Check frequency
    const dayOfWeek = checkDate.getDay();
    
    switch (schedule.frequency) {
      case 'daily':
        return true;
      case 'weekdays':
        return dayOfWeek >= 1 && dayOfWeek <= 5;
      case 'weekends':
        return dayOfWeek === 0 || dayOfWeek === 6;
      case 'weekly':
        return schedule.customDays.includes(dayOfWeek);
      case 'biweekly':
        // Check every other week starting from startDate
        const weeksDiff = Math.floor((checkDate - startDate) / (7 * 24 * 60 * 60 * 1000));
        return weeksDiff % 2 === 0 && schedule.customDays.includes(dayOfWeek);
      case 'monthly':
        return checkDate.getDate() === startDate.getDate();
      case 'custom':
        return schedule.customDays.includes(dayOfWeek);
      default:
        return false;
    }
  };

  // Get schedules for a specific date
  const getSchedulesForDate = (date) => {
    return schedules.filter(schedule => 
      schedule.status === 'Active' && 
      isScheduleOnDate(schedule, date)
    );
  };

  // Generate next trip date
  const generateNextTrip = (schedule) => {
    const today = new Date();
    let nextDate = new Date(today);
    let found = false;
    
    // Look for next occurrence within next 30 days
    for (let i = 0; i < 30; i++) {
      if (isScheduleOnDate(schedule, nextDate)) {
        found = true;
        break;
      }
      nextDate.setDate(nextDate.getDate() + 1);
    }
    
    return found ? nextDate.toISOString().split('T')[0] : 'No upcoming trips';
  };

  // Real-time filtering and sorting
  useEffect(() => {
    let result = schedules;

    // Search filter
    if (searchTerm) {
      result = result.filter(schedule => {
        const route = getRouteById(schedule.routeId);
        const vehicle = getVehicleById(schedule.vehicleId);
        const driver = getDriverById(schedule.driverId);
        
        return (
          (route && `${route.from} to ${route.to}`.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (vehicle && vehicle.id.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (driver && driver.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
          schedule.departure.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(schedule => schedule.status === statusFilter);
    }

    // Route filter
    if (routeFilter !== 'All') {
      result = result.filter(schedule => schedule.routeId.toString() === routeFilter);
    }

    // Frequency filter
    if (frequencyFilter !== 'All') {
      result = result.filter(schedule => schedule.frequency === frequencyFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'nextTrip':
          return new Date(a.nextTrip) - new Date(b.nextTrip);
        case 'departure':
          return a.departure.localeCompare(b.departure);
        case 'route':
          const routeA = getRouteById(a.routeId);
          const routeB = getRouteById(b.routeId);
          return routeA ? routeA.from.localeCompare(routeB?.from || '') : 0;
        case 'onTimePerformance':
          return b.onTimePerformance - a.onTimePerformance;
        case 'bookedSeats':
          return (b.bookedSeats / b.capacity) - (a.bookedSeats / a.capacity);
        default:
          return 0;
      }
    });

    setFilteredSchedules(result);
    setCurrentPage(1);
  }, [schedules, searchTerm, statusFilter, routeFilter, frequencyFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentSchedules = filteredSchedules.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredSchedules.length / itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.routeId || !formData.vehicleId || !formData.driverId) {
      alert('Please select route, vehicle, and driver');
      return;
    }

    if (!formData.departure || !formData.arrival) {
      alert('Please enter departure and arrival times');
      return;
    }

    // Check for time conflicts
    const departureTime = new Date(`2000-01-01T${formData.departure}`);
    const arrivalTime = new Date(`2000-01-01T${formData.arrival}`);
    
    if (departureTime >= arrivalTime) {
      alert('Departure time must be before arrival time');
      return;
    }

    // Check for overlapping schedules
    const hasConflict = schedules.some(schedule => {
      if (editingSchedule && schedule.id === editingSchedule.id) return false;
      
      // Same vehicle
      if (schedule.vehicleId === formData.vehicleId) {
        const existingDeparture = new Date(`2000-01-01T${schedule.departure}`);
        const existingArrival = new Date(`2000-01-01T${schedule.arrival}`);
        
        // Check time overlap (simplified check)
        return (
          (departureTime >= existingDeparture && departureTime < existingArrival) ||
          (arrivalTime > existingDeparture && arrivalTime <= existingArrival) ||
          (departureTime <= existingDeparture && arrivalTime >= existingArrival)
        );
      }
      return false;
    });

    if (hasConflict) {
      alert('Vehicle scheduling conflict detected. The vehicle is already scheduled during this time.');
      return;
    }

    const duration = calculateDuration(formData.departure, formData.arrival);
    const route = getRouteById(parseInt(formData.routeId));
    const capacity = getVehicleById(formData.vehicleId)?.capacity || 0;

    if (editingSchedule) {
      // Update existing schedule
      setSchedules(schedules.map(schedule =>
        schedule.id === editingSchedule.id
          ? { 
              ...formData, 
              id: editingSchedule.id,
              capacity,
              duration,
              bookedSeats: editingSchedule.bookedSeats,
              onTimePerformance: editingSchedule.onTimePerformance,
              lastTrip: editingSchedule.lastTrip,
              nextTrip: generateNextTrip({ ...formData, id: editingSchedule.id })
            }
          : schedule
      ));
      setEditingSchedule(null);
    } else {
      // Add new schedule
      const newId = Math.max(...schedules.map(s => s.id)) + 1;
      const newSchedule = {
        ...formData,
        id: newId,
        routeId: parseInt(formData.routeId),
        driverId: parseInt(formData.driverId),
        capacity,
        duration,
        bookedSeats: Math.floor(Math.random() * capacity * 0.8),
        onTimePerformance: 90 + Math.random() * 10,
        lastTrip: new Date().toISOString().split('T')[0],
        nextTrip: generateNextTrip({ ...formData, id: newId })
      };
      setSchedules([...schedules, newSchedule]);
    }
    
    setFormData({
      routeId: '',
      vehicleId: '',
      driverId: '',
      departure: '08:00',
      arrival: '12:00',
      frequency: 'daily',
      customDays: [],
      status: 'Active',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      capacity: '',
      notes: ''
    });
    setShowForm(false);
  };

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    setFormData({
      routeId: schedule.routeId.toString(),
      vehicleId: schedule.vehicleId,
      driverId: schedule.driverId.toString(),
      departure: schedule.departure,
      arrival: schedule.arrival,
      frequency: schedule.frequency,
      customDays: schedule.customDays,
      status: schedule.status,
      startDate: schedule.startDate,
      endDate: schedule.endDate,
      capacity: schedule.capacity.toString(),
      notes: schedule.notes || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setScheduleToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setSchedules(schedules.filter(schedule => schedule.id !== scheduleToDelete));
    setShowDeleteModal(false);
    setScheduleToDelete(null);
  };

  const toggleStatus = (id, newStatus) => {
    setSchedules(schedules.map(schedule =>
      schedule.id === id
        ? { ...schedule, status: newStatus }
        : schedule
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'Suspended': return '#f59e0b';
      case 'Completed': return '#3b82f6';
      case 'Cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getFrequencyColor = (frequency) => {
    switch (frequency) {
      case 'daily': return '#10b981';
      case 'weekdays': return '#3b82f6';
      case 'weekends': return '#8b5cf6';
      case 'weekly': return '#f59e0b';
      case 'biweekly': return '#ec4899';
      case 'monthly': return '#06b6d4';
      default: return '#6b7280';
    }
  };

  const getOccupancyColor = (booked, capacity) => {
    const percentage = (booked / capacity) * 100;
    if (percentage >= 90) return '#ef4444';
    if (percentage >= 70) return '#f59e0b';
    return '#10b981';
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setRouteFilter('All');
    setFrequencyFilter('All');
    setSortBy('nextTrip');
  };

  const getScheduleStats = () => {
    const activeSchedules = schedules.filter(s => s.status === 'Active');
    const totalCapacity = activeSchedules.reduce((sum, s) => sum + s.capacity, 0);
    const totalBooked = activeSchedules.reduce((sum, s) => sum + s.bookedSeats, 0);
    
    return {
      total: schedules.length,
      active: activeSchedules.length,
      occupancy: totalCapacity > 0 ? Math.round((totalBooked / totalCapacity) * 100) : 0,
      avgOnTime: activeSchedules.length > 0 
        ? Math.round(activeSchedules.reduce((sum, s) => sum + s.onTimePerformance, 0) / activeSchedules.length)
        : 0
    };
  };

  // Calendar tile content
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const dateSchedules = getSchedulesForDate(date);
      if (dateSchedules.length > 0) {
        return (
          <div style={{ fontSize: '10px', color: '#3b82f6', marginTop: '2px' }}>
            {dateSchedules.length} trip{dateSchedules.length !== 1 ? 's' : ''}
          </div>
        );
      }
    }
    return null;
  };

  // Calendar tile class
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const dateSchedules = getSchedulesForDate(date);
      if (dateSchedules.length > 0) {
        return 'has-schedules';
      }
    }
    return '';
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Schedule Management</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn btn-secondary" 
            onClick={resetFilters}
            style={{ backgroundColor: '#6b7280' }}
          >
            Reset Filters
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setEditingSchedule(null);
              setFormData({
                routeId: '',
                vehicleId: '',
                driverId: '',
                departure: '08:00',
                arrival: '12:00',
                frequency: 'daily',
                customDays: [],
                status: 'Active',
                startDate: new Date().toISOString().split('T')[0],
                endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
                capacity: '',
                notes: ''
              });
              setShowForm(true);
            }}
          >
            + New Schedule
          </button>
        </div>
      </div>

      {/* View Toggle */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Trip Schedules</h3>
          <div style={{ display: 'flex', gap: '5px' }}>
            <button
              className={`btn btn-secondary ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
              style={{ padding: '5px 15px' }}
            >
              📋 List
            </button>
            <button
              className={`btn btn-secondary ${view === 'calendar' ? 'active' : ''}`}
              onClick={() => setView('calendar')}
              style={{ padding: '5px 15px' }}
            >
              📅 Calendar
            </button>
            <button
              className={`btn btn-secondary ${view === 'timeline' ? 'active' : ''}`}
              onClick={() => setView('timeline')}
              style={{ padding: '5px 15px' }}
            >
              ⏰ Timeline
            </button>
          </div>
        </div>
      </div>

      {/* Schedule Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div className="card">
          <h4>Total Schedules</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {getScheduleStats().total}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            {getScheduleStats().active} active
          </div>
        </div>
        <div className="card">
          <h4>Occupancy Rate</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: getOccupancyColor(getScheduleStats().occupancy, 100) }}>
            {getScheduleStats().occupancy}%
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Average seat utilization
          </div>
        </div>
        <div className="card">
          <h4>On-time Performance</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: getScheduleStats().avgOnTime >= 95 ? '#10b981' : '#f59e0b' }}>
            {getScheduleStats().avgOnTime}%
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Average across all schedules
          </div>
        </div>
        <div className="card">
          <h4>Next 7 Days</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {schedules.filter(s => 
              s.status === 'Active' && 
              new Date(s.nextTrip) <= new Date(new Date().setDate(new Date().getDate() + 7))
            ).length}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Upcoming trips
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Search Schedules</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by route, vehicle, or time..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label>Status Filter</label>
            <select
              className="form-control"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label>Route Filter</label>
            <select
              className="form-control"
              value={routeFilter}
              onChange={(e) => setRouteFilter(e.target.value)}
            >
              <option value="All">All Routes</option>
              {availableRoutes.map(route => (
                <option key={route.id} value={route.id}>
                  {route.from} → {route.to}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Frequency Filter</label>
            <select
              className="form-control"
              value={frequencyFilter}
              onChange={(e) => setFrequencyFilter(e.target.value)}
            >
              <option value="All">All Frequencies</option>
              {frequencyOptions.map(freq => (
                <option key={freq.value} value={freq.value}>
                  {freq.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Sort By</label>
            <select
              className="form-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="nextTrip">Next Trip (Soonest)</option>
              <option value="departure">Departure Time</option>
              <option value="route">Route (A-Z)</option>
              <option value="onTimePerformance">On-time Performance (High-Low)</option>
              <option value="bookedSeats">Occupancy (High-Low)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredSchedules.length} of {schedules.length} schedules
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {routeFilter !== 'All' && ` • Route: ${availableRoutes.find(r => r.id.toString() === routeFilter)?.from} → ${availableRoutes.find(r => r.id.toString() === routeFilter)?.to}`}
          {frequencyFilter !== 'All' && ` • Frequency: ${frequencyOptions.find(f => f.value === frequencyFilter)?.label}`}
        </div>
      </div>

      {/* Calendar View */}
      {view === 'calendar' && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '20px' }}>Schedule Calendar</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px' }}>
            <div>
              <Calendar
                onChange={setCalendarDate}
                value={calendarDate}
                tileContent={tileContent}
                tileClassName={tileClassName}
              />
              <style>{`
                .has-schedules {
                  background-color: #f0f9ff !important;
                  border: 1px solid #bae6fd !important;
                }
                .react-calendar__tile--active {
                  background-color: #3b82f6 !important;
                  color: white !important;
                }
              `}</style>
            </div>
            <div>
              <h4>Schedules for {calendarDate.toLocaleDateString()}</h4>
              <div style={{ marginTop: '15px' }}>
                {getSchedulesForDate(calendarDate).length > 0 ? (
                  getSchedulesForDate(calendarDate).map(schedule => {
                    const route = getRouteById(schedule.routeId);
                    const vehicle = getVehicleById(schedule.vehicleId);
                    const driver = getDriverById(schedule.driverId);
                    
                    return (
                      <div key={schedule.id} style={{ 
                        padding: '10px',
                        marginBottom: '10px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '6px',
                        backgroundColor: '#f9fafb'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong>{schedule.departure} - {schedule.arrival}</strong>
                          <span style={{ 
                            fontSize: '12px',
                            padding: '2px 8px',
                            backgroundColor: getStatusColor(schedule.status),
                            color: 'white',
                            borderRadius: '12px'
                          }}>
                            {schedule.status}
                          </span>
                        </div>
                        <div style={{ fontSize: '14px', marginTop: '5px' }}>
                          {route?.from} → {route?.to}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                          {vehicle?.id} • {driver?.name} • {schedule.capacity} seats
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>
                    No schedules for this date
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timeline View */}
      {view === 'timeline' && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '20px' }}>Daily Timeline</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '100px 1fr',
            gap: '10px'
          }}>
            {/* Time labels */}
            <div>
              {Array.from({ length: 24 }, (_, i) => (
                <div key={i} style={{ 
                  height: '60px',
                  borderBottom: '1px solid #e5e7eb',
                  padding: '5px',
                  fontSize: '12px',
                  color: '#6b7280'
                }}>
                  {i.toString().padStart(2, '0')}:00
                </div>
              ))}
            </div>
            
            {/* Timeline */}
            <div style={{ position: 'relative' }}>
              {/* Time grid */}
              {Array.from({ length: 24 }, (_, i) => (
                <div key={i} style={{ 
                  height: '60px',
                  borderBottom: '1px solid #e5e7eb',
                  position: 'relative'
                }}></div>
              ))}
              
              {/* Schedule blocks */}
              {schedules.filter(s => s.status === 'Active').slice(0, 10).map(schedule => {
                const [depHours, depMinutes] = schedule.departure.split(':').map(Number);
                const [arrHours, arrMinutes] = schedule.arrival.split(':').map(Number);
                
                const top = (depHours + depMinutes / 60) * 60;
                const height = ((arrHours + arrMinutes / 60) - (depHours + depMinutes / 60)) * 60;
                
                const route = getRouteById(schedule.routeId);
                
                return (
                  <div
                    key={schedule.id}
                    style={{
                      position: 'absolute',
                      top: `${top}px`,
                      left: '10px',
                      right: '10px',
                      height: `${height}px`,
                      backgroundColor: getFrequencyColor(schedule.frequency),
                      opacity: 0.8,
                      borderRadius: '4px',
                      padding: '5px',
                      color: 'white',
                      fontSize: '11px',
                      overflow: 'hidden',
                      zIndex: 1
                    }}
                    title={`${schedule.departure} - ${schedule.arrival}: ${route?.from} → ${route?.to}`}
                  >
                    <div style={{ fontWeight: 'bold' }}>{schedule.departure} - {schedule.arrival}</div>
                    <div style={{ fontSize: '10px' }}>{route?.from} → {route?.to}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>
            {editingSchedule ? 'Edit Schedule' : 'Create New Schedule'}
            {editingSchedule && (
              <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '10px' }}>
                Editing Schedule #{editingSchedule.id}
              </span>
            )}
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {/* Route Selection */}
              <div className="form-group">
                <label>Select Route *</label>
                <select
                  className="form-control"
                  value={formData.routeId}
                  onChange={(e) => setFormData({...formData, routeId: e.target.value})}
                  required
                >
                  <option value="">Choose a route</option>
                  {availableRoutes.map(route => (
                    <option key={route.id} value={route.id}>
                      {route.from} → {route.to} ({route.distance}, {route.fare})
                    </option>
                  ))}
                </select>
                {formData.routeId && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    {getRouteById(parseInt(formData.routeId))?.stops} stops • {calculateDuration(formData.departure, formData.arrival)}
                  </small>
                )}
              </div>
              
              {/* Vehicle Selection */}
              <div className="form-group">
                <label>Select Vehicle *</label>
                <select
                  className="form-control"
                  value={formData.vehicleId}
                  onChange={(e) => {
                    setFormData({...formData, vehicleId: e.target.value});
                    const vehicle = getVehicleById(e.target.value);
                    if (vehicle) {
                      setFormData(prev => ({...prev, capacity: vehicle.capacity.toString()}));
                    }
                  }}
                  required
                >
                  <option value="">Choose a vehicle</option>
                  {availableVehicles.map(vehicle => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.id} ({vehicle.model}, {vehicle.capacity} seats)
                    </option>
                  ))}
                </select>
                {formData.vehicleId && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Capacity: {getVehicleById(formData.vehicleId)?.capacity} seats
                  </small>
                )}
              </div>
              
              {/* Driver Selection */}
              <div className="form-group">
                <label>Select Driver *</label>
                <select
                  className="form-control"
                  value={formData.driverId}
                  onChange={(e) => setFormData({...formData, driverId: e.target.value})}
                  required
                >
                  <option value="">Choose a driver</option>
                  {availableDrivers.map(driver => (
                    <option key={driver.id} value={driver.id}>
                      {driver.name} ({driver.license}, ⭐ {driver.rating})
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Departure Time */}
              <div className="form-group">
                <label>Departure Time *</label>
                <input
                  type="time"
                  className="form-control"
                  value={formData.departure}
                  onChange={(e) => setFormData({...formData, departure: e.target.value})}
                  required
                />
              </div>
              
              {/* Arrival Time */}
              <div className="form-group">
                <label>Arrival Time *</label>
                <input
                  type="time"
                  className="form-control"
                  value={formData.arrival}
                  onChange={(e) => setFormData({...formData, arrival: e.target.value})}
                  required
                />
              </div>
              
              {/* Frequency */}
              <div className="form-group">
                <label>Frequency *</label>
                <select
                  className="form-control"
                  value={formData.frequency}
                  onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                  required
                >
                  {frequencyOptions.map(freq => (
                    <option key={freq.value} value={freq.value}>
                      {freq.label}
                    </option>
                  ))}
                </select>
                {formData.frequency && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    {frequencyOptions.find(f => f.value === formData.frequency)?.description}
                  </small>
                )}
              </div>
              
              {/* Custom Days (for weekly/biweekly/custom frequency) */}
              {(formData.frequency === 'weekly' || formData.frequency === 'biweekly' || formData.frequency === 'custom') && (
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Select Days</label>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {daysOfWeek.map(day => (
                      <label key={day.id} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <input
                          type="checkbox"
                          checked={formData.customDays.includes(day.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({
                                ...formData,
                                customDays: [...formData.customDays, day.id]
                              });
                            } else {
                              setFormData({
                                ...formData,
                                customDays: formData.customDays.filter(d => d !== day.id)
                              });
                            }
                          }}
                        />
                        <span>{day.short}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Start Date */}
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                />
              </div>
              
              {/* End Date */}
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                />
              </div>
              
              {/* Status */}
              <div className="form-group">
                <label>Status</label>
                <select
                  className="form-control"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            {/* Notes */}
            <div className="form-group" style={{ marginTop: '15px' }}>
              <label>Notes</label>
              <textarea
                className="form-control"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="Add any special instructions or notes..."
                rows="3"
              />
            </div>
            
            {/* Schedule Preview */}
            {formData.routeId && formData.departure && formData.arrival && (
              <div className="card" style={{ 
                marginTop: '20px', 
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd'
              }}>
                <h4 style={{ color: '#0369a1', marginBottom: '10px' }}>Schedule Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div>
                    <strong>Route:</strong> {getRouteById(parseInt(formData.routeId))?.from} → {getRouteById(parseInt(formData.routeId))?.to}
                  </div>
                  <div>
                    <strong>Time:</strong> {formData.departure} - {formData.arrival}
                  </div>
                  <div>
                    <strong>Duration:</strong> {calculateDuration(formData.departure, formData.arrival)}
                  </div>
                  <div>
                    <strong>Frequency:</strong> {frequencyOptions.find(f => f.value === formData.frequency)?.label}
                  </div>
                  <div>
                    <strong>Capacity:</strong> {formData.capacity} seats
                  </div>
                  <div>
                    <strong>Next Occurrence:</strong> {generateNextTrip({...formData, id: editingSchedule?.id || 0})}
                  </div>
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-primary">
                {editingSchedule ? 'Update Schedule' : 'Create Schedule'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingSchedule(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Schedules Table (List View) */}
      {view === 'list' && (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Schedule</th>
                <th>Route</th>
                <th>Vehicle & Driver</th>
                <th>Time</th>
                <th>Frequency</th>
                <th>Occupancy</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentSchedules.length > 0 ? (
                currentSchedules.map((schedule) => {
                  const route = getRouteById(schedule.routeId);
                  const vehicle = getVehicleById(schedule.vehicleId);
                  const driver = getDriverById(schedule.driverId);
                  const occupancy = schedule.capacity > 0 ? Math.round((schedule.bookedSeats / schedule.capacity) * 100) : 0;
                  
                  return (
                    <tr key={schedule.id} style={{ transition: 'background-color 0.3s' }}>
                      <td>
                        <div>
                          <strong>Schedule #{schedule.id}</strong>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            Next: {schedule.nextTrip} • Last: {schedule.lastTrip}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <strong>{route?.from} → {route?.to}</strong>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            {route?.distance} • {schedule.duration}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <span style={{ color: '#059669', fontWeight: 'bold' }}>{vehicle?.id}</span>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            {driver?.name} • {schedule.capacity} seats
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <span style={{ fontWeight: 'bold' }}>{schedule.departure} - {schedule.arrival}</span>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            {schedule.duration}
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ 
                          padding: '2px 8px',
                          backgroundColor: getFrequencyColor(schedule.frequency),
                          color: 'white',
                          borderRadius: '12px',
                          fontSize: '12px'
                        }}>
                          {getFrequencyByValue(schedule.frequency)?.label || schedule.frequency}
                        </span>
                        {schedule.customDays.length > 0 && (
                          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                            {schedule.customDays.map(d => daysOfWeek[d]?.short).join(', ')}
                          </div>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: getOccupancyColor(schedule.bookedSeats, schedule.capacity) }}>
                                {occupancy}%
                              </span>
                              <span>{schedule.bookedSeats}/{schedule.capacity}</span>
                            </div>
                            <div style={{
                              height: '8px',
                              backgroundColor: '#e5e7eb',
                              borderRadius: '4px',
                              marginTop: '2px',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                height: '100%',
                                width: `${occupancy}%`,
                                backgroundColor: getOccupancyColor(schedule.bookedSeats, schedule.capacity),
                                borderRadius: '4px'
                              }}></div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <button
                          className="status-badge"
                          style={{ 
                            backgroundColor: getStatusColor(schedule.status),
                            color: 'white',
                            cursor: 'pointer',
                            border: 'none',
                            fontSize: '12px',
                            padding: '4px 8px',
                            borderRadius: '12px'
                          }}
                          onClick={() => {
                            const statuses = ['Active', 'Suspended', 'Completed', 'Cancelled'];
                            const currentIndex = statuses.indexOf(schedule.status);
                            const nextStatus = statuses[(currentIndex + 1) % statuses.length];
                            toggleStatus(schedule.id, nextStatus);
                          }}
                        >
                          {schedule.status}
                        </button>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                          <button
                            className="btn btn-secondary"
                            onClick={() => handleEdit(schedule)}
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-secondary"
                            onClick={() => handleDelete(schedule.id)}
                            style={{ 
                              fontSize: '12px', 
                              padding: '4px 8px',
                              backgroundColor: '#ef4444',
                              color: 'white'
                            }}
                          >
                            Delete
                          </button>
                          <button
                            className="btn btn-secondary"
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                          >
                            View Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ color: '#6b7280' }}>
                      No schedules found. {searchTerm && `Try a different search term.`}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination */}
          {filteredSchedules.length > 0 && (
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '1px solid #e5e7eb'
            }}>
              <div style={{ color: '#6b7280' }}>
                Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredSchedules.length)} of {filteredSchedules.length} schedules
              </div>
              
              <div style={{ display: 'flex', gap: '5px' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  style={{ padding: '5px 10px' }}
                >
                  ← Previous
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      className="btn btn-secondary"
                      onClick={() => setCurrentPage(pageNum)}
                      style={{
                        padding: '5px 10px',
                        backgroundColor: currentPage === pageNum ? '#3b82f6' : undefined,
                        color: currentPage === pageNum ? 'white' : undefined
                      }}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                {totalPages > 5 && (
                  <span style={{ padding: '5px' }}>...</span>
                )}
                
                <button
                  className="btn btn-secondary"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  style={{ padding: '5px 10px' }}
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1001
        }}>
          <div className="card" style={{ width: '400px' }}>
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete this schedule? This will also cancel all future trips for this schedule.</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                className="btn btn-primary"
                onClick={confirmDelete}
                style={{ backgroundColor: '#ef4444', borderColor: '#ef4444' }}
              >
                Delete
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowDeleteModal(false);
                  setScheduleToDelete(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;