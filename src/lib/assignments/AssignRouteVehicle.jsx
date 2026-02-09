import { useState, useEffect } from 'react';

const AssignRouteVehicle = () => {
  // Available routes (simulating data from Routes page)
  const availableRoutes = [
    { id: 1, from: 'New York', to: 'Boston', distance: '340km', stops: 4, fare: '$45', status: 'Active' },
    { id: 2, from: 'Los Angeles', to: 'San Francisco', distance: '560km', stops: 6, fare: '$65', status: 'Active' },
    { id: 3, from: 'Chicago', to: 'Detroit', distance: '280km', stops: 3, fare: '$35', status: 'Active' },
    { id: 4, from: 'Miami', to: 'Orlando', distance: '320km', stops: 5, fare: '$40', status: 'Active' },
    { id: 5, from: 'Seattle', to: 'Portland', distance: '280km', stops: 4, fare: '$38', status: 'Active' },
    { id: 6, from: 'Dallas', to: 'Houston', distance: '380km', stops: 5, fare: '$50', status: 'Inactive' },
    { id: 7, from: 'Denver', to: 'Colorado Springs', distance: '120km', stops: 2, fare: '$25', status: 'Active' },
    { id: 8, from: 'Atlanta', to: 'Charlotte', distance: '400km', stops: 6, fare: '$55', status: 'Active' },
  ];

  // Available EV buses (simulating data from Buses page)
  const availableVehicles = [
    { id: 'EV-001', model: 'BYD K9M', capacity: 50, type: 'electric_citybus', status: 'Available', battery: 85, range: 350 },
    { id: 'EV-002', model: 'Yutong E12', capacity: 45, type: 'electric_coach', status: 'Available', battery: 65, range: 292 },
    { id: 'EV-003', model: 'Proterra ZX5', capacity: 60, type: 'electric_sleeper', status: 'Charging', battery: 40, range: 160 },
    { id: 'EV-004', model: 'VDL Citea SLF-120', capacity: 40, type: 'electric_minibus', status: 'Maintenance', battery: 100, range: 250 },
    { id: 'EV-005', model: 'Solaris Urbino 12', capacity: 55, type: 'electric_citybus', status: 'Available', battery: 90, range: 315 },
    { id: 'EV-006', model: 'Alexander Dennis Enviro400EV', capacity: 80, type: 'electric_double_decker', status: 'On Trip', battery: 55, range: 275 },
    { id: 'EV-007', model: 'BYD C9', capacity: 45, type: 'electric_coach', status: 'Available', battery: 75, range: 300 },
    { id: 'EV-008', model: 'New Flyer Xcelsior CHARGE', capacity: 60, type: 'electric_citybus', status: 'Available', battery: 95, range: 200 },
  ];

  // Available drivers (simulating data from Drivers page)
  const availableDrivers = [
    { id: 1, name: 'Robert Chen', license: 'DL-2023-001', type: 'electric_bus', status: 'Available', rating: 4.8 },
    { id: 2, name: 'Maria Garcia', license: 'DL-2023-002', type: 'long_route', status: 'On Duty', rating: 4.9 },
    { id: 3, name: 'James Wilson', license: 'DL-2023-003', type: 'city_bus', status: 'Available', rating: 4.5 },
    { id: 4, name: 'Sarah Johnson', license: 'DL-2023-004', type: 'tourist', status: 'Available', rating: 4.7 },
    { id: 5, name: 'Michael Brown', license: 'DL-2023-005', type: 'electric_bus', status: 'Training', rating: 4.3 },
    { id: 6, name: 'Lisa Martinez', license: 'DL-2023-006', type: 'double_decker', status: 'On Duty', rating: 4.8 },
    { id: 7, name: 'David Lee', license: 'DL-2023-007', type: 'electric_bus', status: 'Available', rating: 4.6 },
    { id: 8, name: 'Emily Davis', license: 'DL-2023-008', type: 'city_bus', status: 'Available', rating: 4.4 },
  ];

  // Schedule options
  const scheduleOptions = [
    { value: 'daily_am', label: 'Daily Morning (08:00 AM)', frequency: 'Daily' },
    { value: 'daily_pm', label: 'Daily Afternoon (02:00 PM)', frequency: 'Daily' },
    { value: 'daily_evening', label: 'Daily Evening (06:00 PM)', frequency: 'Daily' },
    { value: 'weekdays', label: 'Weekdays Only (Mon-Fri 07:30 AM)', frequency: 'Weekdays' },
    { value: 'weekends', label: 'Weekends Only (Sat-Sun 09:00 AM)', frequency: 'Weekends' },
    { value: 'hourly', label: 'Hourly Service (06:00 AM - 10:00 PM)', frequency: 'Hourly' },
    { value: 'peak_hours', label: 'Peak Hours Only (07-09 AM, 5-7 PM)', frequency: 'Peak Hours' },
    { value: 'night_service', label: 'Night Service (10:00 PM - 06:00 AM)', frequency: 'Nightly' },
  ];

  // Initial assignments
  const initialAssignments = [
    { 
      id: 1, 
      routeId: 1, 
      vehicleId: 'EV-001', 
      driverId: 1, 
      schedule: 'daily_am',
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      lastTrip: '2024-01-14 18:30',
      nextTrip: '2024-01-15 08:00',
      tripsCompleted: 245,
      performance: 98.5
    },
    { 
      id: 2, 
      routeId: 2, 
      vehicleId: 'EV-005', 
      driverId: 4, 
      schedule: 'daily_pm',
      status: 'Active',
      startDate: '2024-01-10',
      endDate: '2024-12-31',
      lastTrip: '2024-01-14 20:00',
      nextTrip: '2024-01-15 14:00',
      tripsCompleted: 210,
      performance: 97.2
    },
    { 
      id: 3, 
      routeId: 7, 
      vehicleId: 'EV-007', 
      driverId: 7, 
      schedule: 'hourly',
      status: 'Active',
      startDate: '2024-01-05',
      endDate: '2024-12-31',
      lastTrip: '2024-01-14 21:00',
      nextTrip: '2024-01-15 07:00',
      tripsCompleted: 180,
      performance: 99.1
    },
    { 
      id: 4, 
      routeId: 5, 
      vehicleId: 'EV-002', 
      driverId: 2, 
      schedule: 'weekdays',
      status: 'Suspended',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      lastTrip: '2024-01-12 17:00',
      nextTrip: '2024-01-16 09:00',
      tripsCompleted: 380,
      performance: 96.8
    },
  ];

  const [assignments, setAssignments] = useState(initialAssignments);
  const [filteredAssignments, setFilteredAssignments] = useState(initialAssignments);
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [routeFilter, setRouteFilter] = useState('All');
  const [sortBy, setSortBy] = useState('nextTrip');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [assignmentToDelete, setAssignmentToDelete] = useState(null);
  const [showAutoAssignModal, setShowAutoAssignModal] = useState(false);
  const [formData, setFormData] = useState({
    routeId: '',
    vehicleId: '',
    driverId: '',
    schedule: 'daily_am',
    status: 'Active',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
  });

  // Helper functions to get full objects
  const getRouteById = (id) => availableRoutes.find(r => r.id === id);
  const getVehicleById = (id) => availableVehicles.find(v => v.id === id);
  const getDriverById = (id) => availableDrivers.find(d => d.id === id);
  const getScheduleByValue = (value) => scheduleOptions.find(s => s.value === value);

  // Get available resources (not currently assigned)
  const getAvailableRoutes = () => {
    const assignedRouteIds = assignments.map(a => a.routeId);
    return availableRoutes.filter(route => 
      !assignedRouteIds.includes(route.id) && route.status === 'Active'
    );
  };

  const getAvailableVehicles = () => {
    const assignedVehicleIds = assignments.map(a => a.vehicleId);
    return availableVehicles.filter(vehicle => 
      !assignedVehicleIds.includes(vehicle.id) && vehicle.status === 'Available'
    );
  };

  const getAvailableDrivers = () => {
    const assignedDriverIds = assignments.map(a => a.driverId);
    return availableDrivers.filter(driver => 
      !assignedDriverIds.includes(driver.id) && driver.status === 'Available'
    );
  };

  // Real-time filtering and sorting
  useEffect(() => {
    let result = assignments;

    // Search filter
    if (searchTerm) {
      result = result.filter(assignment => {
        const route = getRouteById(assignment.routeId);
        const vehicle = getVehicleById(assignment.vehicleId);
        const driver = getDriverById(assignment.driverId);
        
        return (
          (route && `${route.from} to ${route.to}`.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (vehicle && vehicle.id.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (driver && driver.name.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      });
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(assignment => assignment.status === statusFilter);
    }

    // Route filter
    if (routeFilter !== 'All') {
      result = result.filter(assignment => assignment.routeId.toString() === routeFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'nextTrip':
          return new Date(a.nextTrip) - new Date(b.nextTrip);
        case 'route':
          const routeA = getRouteById(a.routeId);
          const routeB = getRouteById(b.routeId);
          return routeA ? routeA.from.localeCompare(routeB?.from || '') : 0;
        case 'vehicle':
          const vehicleA = getVehicleById(a.vehicleId);
          const vehicleB = getVehicleById(b.vehicleId);
          return vehicleA ? vehicleA.id.localeCompare(vehicleB?.id || '') : 0;
        case 'performance':
          return b.performance - a.performance;
        case 'tripsCompleted':
          return b.tripsCompleted - a.tripsCompleted;
        default:
          return 0;
      }
    });

    setFilteredAssignments(result);
    setCurrentPage(1);
  }, [assignments, searchTerm, statusFilter, routeFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentAssignments = filteredAssignments.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredAssignments.length / itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.routeId || !formData.vehicleId || !formData.driverId) {
      alert('Please select a route, vehicle, and driver');
      return;
    }

    // Check if route is already assigned
    if (!editingAssignment && assignments.some(a => a.routeId.toString() === formData.routeId && a.status !== 'Suspended')) {
      alert('This route is already assigned to another vehicle');
      return;
    }

    // Check if vehicle is already assigned
    if (!editingAssignment && assignments.some(a => a.vehicleId === formData.vehicleId && a.status !== 'Suspended')) {
      alert('This vehicle is already assigned to another route');
      return;
    }

    // Check if driver is already assigned
    if (!editingAssignment && assignments.some(a => a.driverId.toString() === formData.driverId && a.status !== 'Suspended')) {
      alert('This driver is already assigned to another route');
      return;
    }

    if (editingAssignment) {
      // Update existing assignment
      setAssignments(assignments.map(assignment =>
        assignment.id === editingAssignment.id
          ? { 
              ...formData, 
              id: editingAssignment.id,
              tripsCompleted: editingAssignment.tripsCompleted,
              performance: editingAssignment.performance,
              lastTrip: editingAssignment.lastTrip,
              nextTrip: calculateNextTrip(formData.schedule)
            }
          : assignment
      ));
      setEditingAssignment(null);
    } else {
      // Add new assignment
      const newId = Math.max(...assignments.map(a => a.id)) + 1;
      const newAssignment = {
        ...formData,
        id: newId,
        tripsCompleted: 0,
        performance: 100,
        lastTrip: '-',
        nextTrip: calculateNextTrip(formData.schedule)
      };
      setAssignments([...assignments, newAssignment]);
    }
    
    setFormData({
      routeId: '',
      vehicleId: '',
      driverId: '',
      schedule: 'daily_am',
      status: 'Active',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
    });
    setShowForm(false);
  };

  const handleEdit = (assignment) => {
    setEditingAssignment(assignment);
    setFormData({
      routeId: assignment.routeId.toString(),
      vehicleId: assignment.vehicleId,
      driverId: assignment.driverId.toString(),
      schedule: assignment.schedule,
      status: assignment.status,
      startDate: assignment.startDate,
      endDate: assignment.endDate
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setAssignmentToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setAssignments(assignments.filter(assignment => assignment.id !== assignmentToDelete));
    setShowDeleteModal(false);
    setAssignmentToDelete(null);
  };

  const toggleStatus = (id, newStatus) => {
    setAssignments(assignments.map(assignment =>
      assignment.id === id
        ? { ...assignment, status: newStatus }
        : assignment
    ));
  };

  const calculateNextTrip = (schedule) => {
    const now = new Date();
    const scheduleInfo = getScheduleByValue(schedule);
    
    if (!scheduleInfo) return '-';
    
    let nextTrip = new Date();
    
    if (schedule.includes('daily')) {
      nextTrip.setHours(schedule.includes('am') ? 8 : schedule.includes('pm') ? 14 : 18);
      nextTrip.setMinutes(0);
      
      // If the scheduled time has passed today, schedule for tomorrow
      if (nextTrip < now) {
        nextTrip.setDate(nextTrip.getDate() + 1);
      }
    } else if (schedule.includes('weekdays')) {
      nextTrip.setHours(7);
      nextTrip.setMinutes(30);
      
      // Find next weekday
      while (nextTrip.getDay() === 0 || nextTrip.getDay() === 6 || nextTrip < now) {
        nextTrip.setDate(nextTrip.getDate() + 1);
      }
    } else if (schedule.includes('hourly')) {
      // Next hour
      nextTrip.setHours(now.getHours() + 1);
      nextTrip.setMinutes(0);
    }
    
    return nextTrip.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const autoAssign = () => {
    const availableRoutes = getAvailableRoutes();
    const availableVehicles = getAvailableVehicles();
    const availableDrivers = getAvailableDrivers();
    
    if (availableRoutes.length === 0 || availableVehicles.length === 0 || availableDrivers.length === 0) {
      alert('Not enough available resources for auto-assignment');
      return;
    }

    // Simple matching logic (could be enhanced with more complex algorithms)
    const newAssignments = availableRoutes.slice(0, 3).map((route, index) => {
      const vehicle = availableVehicles[index % availableVehicles.length];
      const driver = availableDrivers[index % availableDrivers.length];
      
      const newId = Math.max(...assignments.map(a => a.id)) + index + 1;
      
      return {
        id: newId,
        routeId: route.id,
        vehicleId: vehicle.id,
        driverId: driver.id,
        schedule: 'daily_am',
        status: 'Active',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
        tripsCompleted: 0,
        performance: 100,
        lastTrip: '-',
        nextTrip: calculateNextTrip('daily_am')
      };
    });
    
    setAssignments([...assignments, ...newAssignments]);
    setShowAutoAssignModal(false);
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

  const getPerformanceColor = (performance) => {
    if (performance >= 95) return '#10b981';
    if (performance >= 90) return '#f59e0b';
    return '#ef4444';
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setRouteFilter('All');
    setSortBy('nextTrip');
  };

  const getResourceStats = () => {
    const totalRoutes = availableRoutes.filter(r => r.status === 'Active').length;
    const totalVehicles = availableVehicles.filter(v => v.status === 'Available').length;
    const totalDrivers = availableDrivers.filter(d => d.status === 'Available').length;
    
    const assignedRoutes = assignments.filter(a => a.status === 'Active').length;
    const assignedVehicles = assignments.filter(a => a.status === 'Active').map(a => a.vehicleId).length;
    const assignedDrivers = assignments.filter(a => a.status === 'Active').map(a => a.driverId).length;
    
    return {
      routes: { total: totalRoutes, assigned: assignedRoutes, available: totalRoutes - assignedRoutes },
      vehicles: { total: totalVehicles, assigned: assignedVehicles, available: totalVehicles - assignedVehicles },
      drivers: { total: totalDrivers, assigned: assignedDrivers, available: totalDrivers - assignedDrivers }
    };
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Route-Vehicle Assignment</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn btn-secondary" 
            onClick={resetFilters}
            style={{ backgroundColor: '#6b7280' }}
          >
            Reset Filters
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setShowAutoAssignModal(true)}
            style={{ backgroundColor: '#8b5cf6' }}
          >
            🚀 Auto Assign
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setEditingAssignment(null);
              setFormData({
                routeId: '',
                vehicleId: '',
                driverId: '',
                schedule: 'daily_am',
                status: 'Active',
                startDate: new Date().toISOString().split('T')[0],
                endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
              });
              setShowForm(true);
            }}
          >
            + New Assignment
          </button>
        </div>
      </div>

      {/* Resource Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div className="card">
          <h4>Routes</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
              {getResourceStats().routes.assigned}/{getResourceStats().routes.total}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>
              <div>Assigned: {getResourceStats().routes.assigned}</div>
              <div>Available: {getResourceStats().routes.available}</div>
            </div>
          </div>
        </div>
        <div className="card">
          <h4>Vehicles</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
              {getResourceStats().vehicles.assigned}/{getResourceStats().vehicles.total}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>
              <div>Assigned: {getResourceStats().vehicles.assigned}</div>
              <div>Available: {getResourceStats().vehicles.available}</div>
            </div>
          </div>
        </div>
        <div className="card">
          <h4>Drivers</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
              {getResourceStats().drivers.assigned}/{getResourceStats().drivers.total}
            </p>
            <div style={{ fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>
              <div>Assigned: {getResourceStats().drivers.assigned}</div>
              <div>Available: {getResourceStats().drivers.available}</div>
            </div>
          </div>
        </div>
        <div className="card">
          <h4>Active Assignments</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
            {assignments.filter(a => a.status === 'Active').length}
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Search Assignments</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by route, vehicle, or driver..."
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
            <label>Sort By</label>
            <select
              className="form-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="nextTrip">Next Trip (Soonest)</option>
              <option value="route">Route (A-Z)</option>
              <option value="vehicle">Vehicle (A-Z)</option>
              <option value="performance">Performance (High-Low)</option>
              <option value="tripsCompleted">Trips Completed (High-Low)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredAssignments.length} of {assignments.length} assignments
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {routeFilter !== 'All' && ` • Route: ${availableRoutes.find(r => r.id.toString() === routeFilter)?.from} → ${availableRoutes.find(r => r.id.toString() === routeFilter)?.to}`}
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>
            {editingAssignment ? 'Edit Assignment' : 'Create New Assignment'}
            {editingAssignment && (
              <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '10px' }}>
                Editing Assignment #{editingAssignment.id}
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
                  {getAvailableRoutes().map(route => (
                    <option key={route.id} value={route.id}>
                      {route.from} → {route.to} ({route.distance}, ${route.fare})
                    </option>
                  ))}
                </select>
                {formData.routeId && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    {getRouteById(parseInt(formData.routeId))?.stops} stops • {getRouteById(parseInt(formData.routeId))?.distance} • {getRouteById(parseInt(formData.routeId))?.fare}
                  </small>
                )}
              </div>
              
              {/* Vehicle Selection */}
              <div className="form-group">
                <label>Select Vehicle *</label>
                <select
                  className="form-control"
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({...formData, vehicleId: e.target.value})}
                  required
                >
                  <option value="">Choose a vehicle</option>
                  {getAvailableVehicles().map(vehicle => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.id} ({vehicle.model}, {vehicle.capacity} seats)
                    </option>
                  ))}
                </select>
                {formData.vehicleId && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Battery: {getVehicleById(formData.vehicleId)?.battery}% • Range: {getVehicleById(formData.vehicleId)?.range}km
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
                  {getAvailableDrivers().map(driver => (
                    <option key={driver.id} value={driver.id}>
                      {driver.name} ({driver.license}, ⭐ {driver.rating})
                    </option>
                  ))}
                </select>
                {formData.driverId && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Type: {availableDrivers.find(d => d.id.toString() === formData.driverId)?.type}
                  </small>
                )}
              </div>
              
              {/* Schedule Selection */}
              <div className="form-group">
                <label>Schedule *</label>
                <select
                  className="form-control"
                  value={formData.schedule}
                  onChange={(e) => setFormData({...formData, schedule: e.target.value})}
                  required
                >
                  {scheduleOptions.map(schedule => (
                    <option key={schedule.value} value={schedule.value}>
                      {schedule.label}
                    </option>
                  ))}
                </select>
                {formData.schedule && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Frequency: {getScheduleByValue(formData.schedule)?.frequency}
                  </small>
                )}
              </div>
              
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
            
            {/* Assignment Preview */}
            {formData.routeId && formData.vehicleId && formData.driverId && (
              <div className="card" style={{ 
                marginTop: '20px', 
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd'
              }}>
                <h4 style={{ color: '#0369a1', marginBottom: '10px' }}>Assignment Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div>
                    <strong>Route:</strong> {getRouteById(parseInt(formData.routeId))?.from} → {getRouteById(parseInt(formData.routeId))?.to}
                  </div>
                  <div>
                    <strong>Vehicle:</strong> {getVehicleById(formData.vehicleId)?.id}
                  </div>
                  <div>
                    <strong>Driver:</strong> {getDriverById(parseInt(formData.driverId))?.name}
                  </div>
                  <div>
                    <strong>Schedule:</strong> {getScheduleByValue(formData.schedule)?.label}
                  </div>
                  <div>
                    <strong>Next Trip:</strong> {calculateNextTrip(formData.schedule)}
                  </div>
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-primary">
                {editingAssignment ? 'Update Assignment' : 'Create Assignment'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingAssignment(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assignments Table */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Route</th>
              <th>Vehicle</th>
              <th>Driver</th>
              <th>Schedule</th>
              <th>Next Trip</th>
              <th>Performance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentAssignments.length > 0 ? (
              currentAssignments.map((assignment) => {
                const route = getRouteById(assignment.routeId);
                const vehicle = getVehicleById(assignment.vehicleId);
                const driver = getDriverById(assignment.driverId);
                const schedule = getScheduleByValue(assignment.schedule);
                
                return (
                  <tr key={assignment.id} style={{ transition: 'background-color 0.3s' }}>
                    <td>
                      <div>
                        <strong>{route?.from} → {route?.to}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          ID: {assignment.id} • {route?.distance} • {route?.fare}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong style={{ color: '#059669' }}>{vehicle?.id}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {vehicle?.model} • {vehicle?.capacity} seats
                          {vehicle?.battery && (
                            <span style={{ 
                              color: vehicle.battery >= 50 ? '#10b981' : '#f59e0b',
                              marginLeft: '5px'
                            }}>
                              🔋 {vehicle.battery}%
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{driver?.name}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {driver?.license} • ⭐ {driver?.rating}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        {schedule?.label.split('(')[0]}
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {schedule?.frequency}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>
                          {assignment.nextTrip}
                        </span>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          Last: {assignment.lastTrip}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <div style={{ 
                          width: '40px', 
                          height: '40px',
                          borderRadius: '50%',
                          background: `conic-gradient(${getPerformanceColor(assignment.performance)} ${assignment.performance * 3.6}deg, #e5e7eb 0deg)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <span style={{ 
                            fontSize: '10px', 
                            fontWeight: 'bold',
                            color: getPerformanceColor(assignment.performance)
                          }}>
                            {assignment.performance}%
                          </span>
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            {assignment.tripsCompleted} trips
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <button
                        className="status-badge"
                        style={{ 
                          backgroundColor: getStatusColor(assignment.status),
                          color: 'white',
                          cursor: 'pointer',
                          border: 'none',
                          fontSize: '12px',
                          padding: '4px 8px',
                          borderRadius: '12px'
                        }}
                        onClick={() => {
                          const statuses = ['Active', 'Suspended', 'Completed', 'Cancelled'];
                          const currentIndex = statuses.indexOf(assignment.status);
                          const nextStatus = statuses[(currentIndex + 1) % statuses.length];
                          toggleStatus(assignment.id, nextStatus);
                        }}
                      >
                        {assignment.status}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleEdit(assignment)}
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleDelete(assignment.id)}
                          style={{ 
                            fontSize: '12px', 
                            padding: '4px 8px',
                            backgroundColor: '#ef4444',
                            color: 'white'
                          }}
                        >
                          Unassign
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
                    No assignments found. {searchTerm && `Try a different search term.`}
                    {getAvailableRoutes().length > 0 && getAvailableVehicles().length > 0 && getAvailableDrivers().length > 0 && (
                      <div style={{ marginTop: '10px' }}>
                        <button 
                          className="btn btn-primary" 
                          onClick={() => setShowForm(true)}
                        >
                          Create First Assignment
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredAssignments.length > 0 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <div style={{ color: '#6b7280' }}>
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredAssignments.length)} of {filteredAssignments.length} assignments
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

      {/* Auto Assign Modal */}
      {showAutoAssignModal && (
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
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '500px' }}>
            <h3>Auto Assignment</h3>
            <p>Automatically assign available routes to available vehicles and drivers.</p>
            
            <div className="card" style={{ margin: '20px 0', backgroundColor: '#f0f9ff' }}>
              <h4>Available Resources</h4>
              <div style={{ marginTop: '10px' }}>
                <p><strong>Routes:</strong> {getAvailableRoutes().length} available</p>
                <p><strong>Vehicles:</strong> {getAvailableVehicles().length} available</p>
                <p><strong>Drivers:</strong> {getAvailableDrivers().length} available</p>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4>Auto-Assign Options</h4>
              <div style={{ marginTop: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <input type="radio" name="autoAssign" defaultChecked />
                  Smart Match (based on vehicle capacity and route demand)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <input type="radio" name="autoAssign" />
                  First Available (assign first available resources)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input type="radio" name="autoAssign" />
                  Performance Based (assign to best performing drivers)
                </label>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={autoAssign}
                disabled={getAvailableRoutes().length === 0 || getAvailableVehicles().length === 0 || getAvailableDrivers().length === 0}
              >
                🚀 Run Auto-Assign
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowAutoAssignModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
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
            <h3>Confirm Unassignment</h3>
            <p>Are you sure you want to unassign this route-vehicle assignment? This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                className="btn btn-primary"
                onClick={confirmDelete}
                style={{ backgroundColor: '#ef4444', borderColor: '#ef4444' }}
              >
                Unassign
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowDeleteModal(false);
                  setAssignmentToDelete(null);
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

export default AssignRouteVehicle;