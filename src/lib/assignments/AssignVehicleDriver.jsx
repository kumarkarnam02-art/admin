import { useState, useEffect } from 'react';

const AssignVehicleDriver = () => {
  // Available EV vehicles (simulating data from Buses page)
  const availableVehicles = [
    { 
      id: 'EV-001', 
      model: 'BYD K9M', 
      capacity: 50, 
      type: 'electric_citybus', 
      status: 'Available',
      battery: 85, 
      range: 350,
      chargingType: 'DC Fast',
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-02-10'
    },
    { 
      id: 'EV-002', 
      model: 'Yutong E12', 
      capacity: 45, 
      type: 'electric_coach', 
      status: 'Available',
      battery: 65, 
      range: 292,
      chargingType: 'DC Fast',
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-02-12'
    },
    { 
      id: 'EV-003', 
      model: 'Proterra ZX5', 
      capacity: 60, 
      type: 'electric_sleeper', 
      status: 'Available',
      battery: 40, 
      range: 160,
      chargingType: 'AC Level 2',
      lastMaintenance: '2024-01-05',
      nextMaintenance: '2024-02-05'
    },
    { 
      id: 'EV-004', 
      model: 'VDL Citea SLF-120', 
      capacity: 40, 
      type: 'electric_minibus', 
      status: 'Maintenance',
      battery: 100, 
      range: 250,
      chargingType: 'DC Fast',
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-02-15'
    },
    { 
      id: 'EV-005', 
      model: 'Solaris Urbino 12', 
      capacity: 55, 
      type: 'electric_citybus', 
      status: 'On Trip',
      battery: 90, 
      range: 315,
      chargingType: 'DC Fast',
      lastMaintenance: '2024-01-08',
      nextMaintenance: '2024-02-08'
    },
    { 
      id: 'EV-006', 
      model: 'Alexander Dennis Enviro400EV', 
      capacity: 80, 
      type: 'electric_double_decker', 
      status: 'Available',
      battery: 55, 
      range: 275,
      chargingType: 'DC Fast',
      lastMaintenance: '2024-01-03',
      nextMaintenance: '2024-02-03'
    },
    { 
      id: 'EV-007', 
      model: 'BYD C9', 
      capacity: 45, 
      type: 'electric_coach', 
      status: 'Available',
      battery: 75, 
      range: 300,
      chargingType: 'DC Fast',
      lastMaintenance: '2024-01-14',
      nextMaintenance: '2024-02-14'
    },
    { 
      id: 'EV-008', 
      model: 'New Flyer Xcelsior CHARGE', 
      capacity: 60, 
      type: 'electric_citybus', 
      status: 'Charging',
      battery: 95, 
      range: 200,
      chargingType: 'AC Level 2',
      lastMaintenance: '2024-01-07',
      nextMaintenance: '2024-02-07'
    },
  ];

  // Available drivers (simulating data from Drivers page)
  const availableDrivers = [
    { 
      id: 1, 
      name: 'Robert Chen', 
      license: 'DL-2023-001', 
      type: 'electric_bus', 
      status: 'Available',
      rating: 4.8,
      experience: '8 years',
      specialization: 'EV Buses',
      licenseExpiry: '2025-06-30',
      lastTraining: '2024-01-10'
    },
    { 
      id: 2, 
      name: 'Maria Garcia', 
      license: 'DL-2023-002', 
      type: 'long_route', 
      status: 'On Duty',
      rating: 4.9,
      experience: '12 years',
      specialization: 'Long Distance',
      licenseExpiry: '2026-03-15',
      lastTraining: '2024-01-05'
    },
    { 
      id: 3, 
      name: 'James Wilson', 
      license: 'DL-2023-003', 
      type: 'city_bus', 
      status: 'Available',
      rating: 4.5,
      experience: '5 years',
      specialization: 'City Transit',
      licenseExpiry: '2024-12-31',
      lastTraining: '2024-01-12'
    },
    { 
      id: 4, 
      name: 'Sarah Johnson', 
      license: 'DL-2023-004', 
      type: 'tourist', 
      status: 'Available',
      rating: 4.7,
      experience: '7 years',
      specialization: 'Tourist Routes',
      licenseExpiry: '2025-09-30',
      lastTraining: '2024-01-08'
    },
    { 
      id: 5, 
      name: 'Michael Brown', 
      license: 'DL-2023-005', 
      type: 'electric_bus', 
      status: 'Training',
      rating: 4.3,
      experience: '3 years',
      specialization: 'EV Buses',
      licenseExpiry: '2024-11-30',
      lastTraining: '2024-01-15'
    },
    { 
      id: 6, 
      name: 'Lisa Martinez', 
      license: 'DL-2023-006', 
      type: 'double_decker', 
      status: 'Available',
      rating: 4.8,
      experience: '10 years',
      specialization: 'Double Decker',
      licenseExpiry: '2025-08-20',
      lastTraining: '2024-01-03'
    },
    { 
      id: 7, 
      name: 'David Lee', 
      license: 'DL-2023-007', 
      type: 'electric_bus', 
      status: 'Available',
      rating: 4.6,
      experience: '6 years',
      specialization: 'EV Buses',
      licenseExpiry: '2025-05-15',
      lastTraining: '2024-01-14'
    },
    { 
      id: 8, 
      name: 'Emily Davis', 
      license: 'DL-2023-008', 
      type: 'city_bus', 
      status: 'Available',
      rating: 4.4,
      experience: '4 years',
      specialization: 'City Transit',
      licenseExpiry: '2024-10-31',
      lastTraining: '2024-01-11'
    },
  ];

  // Assignment duration options
  const durationOptions = [
    { value: 'single_shift', label: 'Single Shift', description: 'One-time assignment for specific shift' },
    { value: 'daily', label: 'Daily', description: 'Daily assignment until further notice' },
    { value: 'weekly', label: 'Weekly', description: 'Weekly assignment for specific days' },
    { value: 'monthly', label: 'Monthly', description: 'Monthly assignment with fixed schedule' },
    { value: 'temporary', label: 'Temporary', description: 'Temporary assignment for specified period' },
    { value: 'permanent', label: 'Permanent', description: 'Permanent assignment until changed' },
  ];

  // Initial assignments with detailed tracking
  const initialAssignments = [
    { 
      id: 1, 
      vehicleId: 'EV-001', 
      driverId: 1, 
      assignmentType: 'daily',
      status: 'Active',
      assignedDate: '2024-01-01',
      startTime: '08:00',
      endTime: '16:00',
      duration: 'Daily',
      assignedBy: 'Admin User',
      notes: 'Primary driver for city routes',
      lastTrip: '2024-01-14 18:30',
      nextShift: '2024-01-15 08:00',
      tripsCompleted: 245,
      safetyScore: 98.5,
      fuelEfficiency: 92.3
    },
    { 
      id: 2, 
      vehicleId: 'EV-005', 
      driverId: 4, 
      assignmentType: 'weekly',
      status: 'Active',
      assignedDate: '2024-01-10',
      startTime: '12:00',
      endTime: '20:00',
      duration: 'Mon-Fri',
      assignedBy: 'Operations Manager',
      notes: 'Tourist route specialist',
      lastTrip: '2024-01-14 20:00',
      nextShift: '2024-01-15 12:00',
      tripsCompleted: 210,
      safetyScore: 97.2,
      fuelEfficiency: 94.1
    },
    { 
      id: 3, 
      vehicleId: 'EV-007', 
      driverId: 7, 
      assignmentType: 'monthly',
      status: 'Active',
      assignedDate: '2024-01-05',
      startTime: '07:00',
      endTime: '15:00',
      duration: 'Monthly',
      assignedBy: 'Fleet Manager',
      notes: 'EV charging protocol expert',
      lastTrip: '2024-01-14 21:00',
      nextShift: '2024-01-15 07:00',
      tripsCompleted: 180,
      safetyScore: 99.1,
      fuelEfficiency: 95.8
    },
    { 
      id: 4, 
      vehicleId: 'EV-002', 
      driverId: 2, 
      assignmentType: 'temporary',
      status: 'Suspended',
      assignedDate: '2024-01-01',
      startTime: '06:00',
      endTime: '14:00',
      duration: 'Until 2024-01-31',
      assignedBy: 'Shift Supervisor',
      notes: 'Cover for regular driver',
      lastTrip: '2024-01-12 17:00',
      nextShift: '2024-01-16 06:00',
      tripsCompleted: 380,
      safetyScore: 96.8,
      fuelEfficiency: 91.5
    },
    { 
      id: 5, 
      vehicleId: 'EV-006', 
      driverId: 6, 
      assignmentType: 'permanent',
      status: 'Active',
      assignedDate: '2023-12-15',
      startTime: '09:00',
      endTime: '17:00',
      duration: 'Permanent',
      assignedBy: 'Head of Operations',
      notes: 'Double decker specialist',
      lastTrip: '2024-01-14 19:00',
      nextShift: '2024-01-15 09:00',
      tripsCompleted: 315,
      safetyScore: 98.2,
      fuelEfficiency: 93.7
    },
  ];

  const [assignments, setAssignments] = useState(initialAssignments);
  const [filteredAssignments, setFilteredAssignments] = useState(initialAssignments);
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [vehicleFilter, setVehicleFilter] = useState('All');
  const [driverFilter, setDriverFilter] = useState('All');
  const [sortBy, setSortBy] = useState('nextShift');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [assignmentToDelete, setAssignmentToDelete] = useState(null);
  const [showBulkAssignModal, setShowBulkAssignModal] = useState(false);
  const [formData, setFormData] = useState({
    vehicleId: '',
    driverId: '',
    assignmentType: 'daily',
    status: 'Active',
    assignedDate: new Date().toISOString().split('T')[0],
    startTime: '08:00',
    endTime: '16:00',
    notes: '',
    assignedBy: 'Admin User'
  });

  // Helper functions to get full objects
  const getVehicleById = (id) => availableVehicles.find(v => v.id === id);
  const getDriverById = (id) => availableDrivers.find(d => d.id === id);
  const getDurationByValue = (value) => durationOptions.find(d => d.value === value);

  // Get available resources (not currently assigned)
  const getAvailableVehicles = () => {
    const assignedVehicleIds = assignments
      .filter(a => a.status === 'Active')
      .map(a => a.vehicleId);
    
    return availableVehicles.filter(vehicle => 
      !assignedVehicleIds.includes(vehicle.id) && vehicle.status === 'Available'
    );
  };

  const getAvailableDrivers = () => {
    const assignedDriverIds = assignments
      .filter(a => a.status === 'Active')
      .map(a => a.driverId);
    
    return availableDrivers.filter(driver => 
      !assignedDriverIds.includes(driver.id) && driver.status === 'Available'
    );
  };

  // Get compatible drivers for a vehicle based on specialization
  const getCompatibleDrivers = (vehicleId) => {
    const vehicle = getVehicleById(vehicleId);
    if (!vehicle) return availableDrivers;
    
    return getAvailableDrivers().filter(driver => {
      // Match driver specialization with vehicle type
      if (vehicle.type.includes('electric') && driver.type === 'electric_bus') return true;
      if (vehicle.type.includes('double_decker') && driver.type === 'double_decker') return true;
      if (vehicle.type.includes('coach') && driver.type === 'long_route') return true;
      if (vehicle.type.includes('citybus') && driver.type === 'city_bus') return true;
      if (vehicle.type.includes('minibus') && driver.type.includes('mini')) return true;
      
      return driver.type === 'city_bus'; // Default fallback
    });
  };

  // Real-time filtering and sorting
  useEffect(() => {
    let result = assignments;

    // Search filter
    if (searchTerm) {
      result = result.filter(assignment => {
        const vehicle = getVehicleById(assignment.vehicleId);
        const driver = getDriverById(assignment.driverId);
        
        return (
          (vehicle && vehicle.id.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (vehicle && vehicle.model.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (driver && driver.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (driver && driver.license.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      });
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(assignment => assignment.status === statusFilter);
    }

    // Vehicle filter
    if (vehicleFilter !== 'All') {
      result = result.filter(assignment => assignment.vehicleId === vehicleFilter);
    }

    // Driver filter
    if (driverFilter !== 'All') {
      result = result.filter(assignment => assignment.driverId.toString() === driverFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'nextShift':
          return new Date(a.nextShift) - new Date(b.nextShift);
        case 'vehicle':
          const vehicleA = getVehicleById(a.vehicleId);
          const vehicleB = getVehicleById(b.vehicleId);
          return vehicleA ? vehicleA.id.localeCompare(vehicleB?.id || '') : 0;
        case 'driver':
          const driverA = getDriverById(a.driverId);
          const driverB = getDriverById(b.driverId);
          return driverA ? driverA.name.localeCompare(driverB?.name || '') : 0;
        case 'safetyScore':
          return b.safetyScore - a.safetyScore;
        case 'tripsCompleted':
          return b.tripsCompleted - a.tripsCompleted;
        default:
          return 0;
      }
    });

    setFilteredAssignments(result);
    setCurrentPage(1);
  }, [assignments, searchTerm, statusFilter, vehicleFilter, driverFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentAssignments = filteredAssignments.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredAssignments.length / itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.vehicleId || !formData.driverId) {
      alert('Please select both a vehicle and a driver');
      return;
    }

    // Check if vehicle is already assigned
    if (!editingAssignment && assignments.some(a => 
      a.vehicleId === formData.vehicleId && 
      a.status === 'Active'
    )) {
      alert('This vehicle is already assigned to another driver');
      return;
    }

    // Check if driver is already assigned
    if (!editingAssignment && assignments.some(a => 
      a.driverId.toString() === formData.driverId && 
      a.status === 'Active'
    )) {
      alert('This driver is already assigned to another vehicle');
      return;
    }

    // Check compatibility
    const vehicle = getVehicleById(formData.vehicleId);
    const driver = getDriverById(parseInt(formData.driverId));
    
    if (vehicle && driver) {
      const isCompatible = getCompatibleDrivers(formData.vehicleId)
        .some(d => d.id === parseInt(formData.driverId));
      
      if (!isCompatible) {
        if (!confirm(`Driver ${driver.name} may not be specialized for ${vehicle.model}. Continue anyway?`)) {
          return;
        }
      }
    }

    if (editingAssignment) {
      // Update existing assignment
      setAssignments(assignments.map(assignment =>
        assignment.id === editingAssignment.id
          ? { 
              ...formData, 
              id: editingAssignment.id,
              tripsCompleted: editingAssignment.tripsCompleted,
              safetyScore: editingAssignment.safetyScore,
              fuelEfficiency: editingAssignment.fuelEfficiency,
              lastTrip: editingAssignment.lastTrip,
              nextShift: calculateNextShift(formData.startTime, formData.assignedDate),
              duration: calculateDuration(formData.assignmentType, formData.assignedDate)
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
        driverId: parseInt(formData.driverId),
        tripsCompleted: 0,
        safetyScore: 100,
        fuelEfficiency: 90,
        lastTrip: '-',
        nextShift: calculateNextShift(formData.startTime, formData.assignedDate),
        duration: calculateDuration(formData.assignmentType, formData.assignedDate)
      };
      setAssignments([...assignments, newAssignment]);
    }
    
    setFormData({
      vehicleId: '',
      driverId: '',
      assignmentType: 'daily',
      status: 'Active',
      assignedDate: new Date().toISOString().split('T')[0],
      startTime: '08:00',
      endTime: '16:00',
      notes: '',
      assignedBy: 'Admin User'
    });
    setShowForm(false);
  };

  const handleEdit = (assignment) => {
    setEditingAssignment(assignment);
    setFormData({
      vehicleId: assignment.vehicleId,
      driverId: assignment.driverId.toString(),
      assignmentType: assignment.assignmentType,
      status: assignment.status,
      assignedDate: assignment.assignedDate,
      startTime: assignment.startTime,
      endTime: assignment.endTime,
      notes: assignment.notes,
      assignedBy: assignment.assignedBy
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

  const calculateNextShift = (startTime, assignedDate) => {
    const now = new Date();
    const [hours, minutes] = startTime.split(':').map(Number);
    
    let nextShift = new Date(assignedDate);
    nextShift.setHours(hours, minutes, 0, 0);
    
    // If the shift time has passed today, schedule for tomorrow
    if (nextShift < now) {
      nextShift.setDate(nextShift.getDate() + 1);
    }
    
    return nextShift.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const calculateDuration = (assignmentType, assignedDate) => {
    switch (assignmentType) {
      case 'single_shift': return 'One Shift';
      case 'daily': return 'Daily';
      case 'weekly': return 'Mon-Fri';
      case 'monthly': return 'Monthly';
      case 'temporary': return `Until ${new Date(new Date(assignedDate).setDate(new Date(assignedDate).getDate() + 30)).toLocaleDateString()}`;
      case 'permanent': return 'Permanent';
      default: return 'Daily';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'Suspended': return '#f59e0b';
      case 'Completed': return '#3b82f6';
      case 'Cancelled': return '#ef4444';
      case 'Pending': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getSafetyScoreColor = (score) => {
    if (score >= 95) return '#10b981';
    if (score >= 90) return '#f59e0b';
    return '#ef4444';
  };

  const getFuelEfficiencyColor = (efficiency) => {
    if (efficiency >= 95) return '#10b981';
    if (efficiency >= 90) return '#f59e0b';
    return '#ef4444';
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setVehicleFilter('All');
    setDriverFilter('All');
    setSortBy('nextShift');
  };

  const getResourceStats = () => {
    const totalVehicles = availableVehicles.filter(v => v.status === 'Available').length;
    const totalDrivers = availableDrivers.filter(d => d.status === 'Available').length;
    
    const assignedVehicles = assignments.filter(a => a.status === 'Active').length;
    const assignedDrivers = assignments.filter(a => a.status === 'Active').length;
    
    return {
      vehicles: { 
        total: totalVehicles, 
        assigned: assignedVehicles, 
        available: totalVehicles - assignedVehicles,
        percentage: totalVehicles > 0 ? Math.round((assignedVehicles / totalVehicles) * 100) : 0
      },
      drivers: { 
        total: totalDrivers, 
        assigned: assignedDrivers, 
        available: totalDrivers - assignedDrivers,
        percentage: totalDrivers > 0 ? Math.round((assignedDrivers / totalDrivers) * 100) : 0
      }
    };
  };

  const bulkAssign = () => {
    const availableVehicles = getAvailableVehicles();
    const availableDrivers = getAvailableDrivers();
    
    if (availableVehicles.length === 0 || availableDrivers.length === 0) {
      alert('Not enough available resources for bulk assignment');
      return;
    }

    // Simple bulk assignment logic
    const newAssignments = availableVehicles.slice(0, Math.min(3, availableDrivers.length)).map((vehicle, index) => {
      const driver = availableDrivers[index];
      
      const newId = Math.max(...assignments.map(a => a.id)) + index + 1;
      
      return {
        id: newId,
        vehicleId: vehicle.id,
        driverId: driver.id,
        assignmentType: 'daily',
        status: 'Active',
        assignedDate: new Date().toISOString().split('T')[0],
        startTime: '08:00',
        endTime: '16:00',
        duration: 'Daily',
        assignedBy: 'Bulk Assignment',
        notes: 'Automatically assigned',
        lastTrip: '-',
        nextShift: calculateNextShift('08:00', new Date().toISOString().split('T')[0]),
        tripsCompleted: 0,
        safetyScore: 100,
        fuelEfficiency: 90
      };
    });
    
    setAssignments([...assignments, ...newAssignments]);
    setShowBulkAssignModal(false);
  };

  const getDriverSpecializationIcon = (type) => {
    switch (type) {
      case 'electric_bus': return '⚡';
      case 'long_route': return '🚌';
      case 'city_bus': return '🏙️';
      case 'tourist': return '🗺️';
      case 'double_decker': return '🚌🚌';
      default: return '👤';
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Vehicle-Driver Assignment</h1>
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
            onClick={() => setShowBulkAssignModal(true)}
            style={{ backgroundColor: '#8b5cf6' }}
          >
            📋 Bulk Assign
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setEditingAssignment(null);
              setFormData({
                vehicleId: '',
                driverId: '',
                assignmentType: 'daily',
                status: 'Active',
                assignedDate: new Date().toISOString().split('T')[0],
                startTime: '08:00',
                endTime: '16:00',
                notes: '',
                assignedBy: 'Admin User'
              });
              setShowForm(true);
            }}
          >
            + New Assignment
          </button>
        </div>
      </div>

      {/* Resource Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div className="card">
          <h4>Vehicle Assignment Rate</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
                {getResourceStats().vehicles.percentage}%
              </p>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                {getResourceStats().vehicles.assigned}/{getResourceStats().vehicles.total} vehicles assigned
              </div>
            </div>
            <div style={{ width: '60px', height: '60px' }}>
              <svg width="60" height="60" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#e5e7eb" strokeWidth="3"></circle>
                <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" 
                  stroke="#3b82f6" strokeWidth="3" strokeLinecap="round"
                  strokeDasharray={`${getResourceStats().vehicles.percentage} 100`}
                  strokeDashoffset="25">
                </circle>
              </svg>
            </div>
          </div>
        </div>
        <div className="card">
          <h4>Driver Assignment Rate</h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
                {getResourceStats().drivers.percentage}%
              </p>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                {getResourceStats().drivers.assigned}/{getResourceStats().drivers.total} drivers assigned
              </div>
            </div>
            <div style={{ width: '60px', height: '60px' }}>
              <svg width="60" height="60" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#e5e7eb" strokeWidth="3"></circle>
                <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" 
                  stroke="#10b981" strokeWidth="3" strokeLinecap="round"
                  strokeDasharray={`${getResourceStats().drivers.percentage} 100`}
                  strokeDashoffset="25">
                </circle>
              </svg>
            </div>
          </div>
        </div>
        <div className="card">
          <h4>Active Assignments</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
            {assignments.filter(a => a.status === 'Active').length}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Avg. Safety Score: {
              (assignments.reduce((sum, a) => sum + a.safetyScore, 0) / assignments.length || 0).toFixed(1)
            }%
          </div>
        </div>
        <div className="card">
          <h4>Compatibility Score</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {Math.round(assignments.reduce((sum, a) => {
              const vehicle = getVehicleById(a.vehicleId);
              const driver = getDriverById(a.driverId);
              return sum + (getCompatibleDrivers(a.vehicleId).some(d => d.id === a.driverId) ? 100 : 0);
            }, 0) / assignments.length || 0)}%
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Driver-Vehicle match quality
          </div>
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
              placeholder="Search by vehicle, driver, or license..."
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
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="form-group">
            <label>Vehicle Filter</label>
            <select
              className="form-control"
              value={vehicleFilter}
              onChange={(e) => setVehicleFilter(e.target.value)}
            >
              <option value="All">All Vehicles</option>
              {availableVehicles.map(vehicle => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.id} ({vehicle.model})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Driver Filter</label>
            <select
              className="form-control"
              value={driverFilter}
              onChange={(e) => setDriverFilter(e.target.value)}
            >
              <option value="All">All Drivers</option>
              {availableDrivers.map(driver => (
                <option key={driver.id} value={driver.id}>
                  {driver.name} ({driver.license})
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
              <option value="nextShift">Next Shift (Soonest)</option>
              <option value="vehicle">Vehicle (A-Z)</option>
              <option value="driver">Driver (A-Z)</option>
              <option value="safetyScore">Safety Score (High-Low)</option>
              <option value="tripsCompleted">Trips Completed (High-Low)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredAssignments.length} of {assignments.length} assignments
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {vehicleFilter !== 'All' && ` • Vehicle: ${vehicleFilter}`}
          {driverFilter !== 'All' && ` • Driver: ${availableDrivers.find(d => d.id.toString() === driverFilter)?.name}`}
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
                      {vehicle.id} - {vehicle.model} ({vehicle.capacity} seats, 🔋 {vehicle.battery}%)
                    </option>
                  ))}
                </select>
                {formData.vehicleId && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Range: {getVehicleById(formData.vehicleId)?.range}km • Next Maintenance: {getVehicleById(formData.vehicleId)?.nextMaintenance}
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
                  {getCompatibleDrivers(formData.vehicleId).map(driver => (
                    <option key={driver.id} value={driver.id}>
                      {driver.name} ({driver.license}) - ⭐ {driver.rating} • {getDriverSpecializationIcon(driver.type)}
                    </option>
                  ))}
                </select>
                {formData.driverId && (
                  <small style={{ 
                    color: getCompatibleDrivers(formData.vehicleId).some(d => d.id === parseInt(formData.driverId)) ? '#10b981' : '#f59e0b',
                    marginTop: '5px', 
                    display: 'block' 
                  }}>
                    {getCompatibleDrivers(formData.vehicleId).some(d => d.id === parseInt(formData.driverId)) 
                      ? '✓ Compatible with selected vehicle' 
                      : '⚠️ May require additional training'}
                  </small>
                )}
              </div>
              
              {/* Assignment Type */}
              <div className="form-group">
                <label>Assignment Type *</label>
                <select
                  className="form-control"
                  value={formData.assignmentType}
                  onChange={(e) => setFormData({...formData, assignmentType: e.target.value})}
                  required
                >
                  {durationOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {formData.assignmentType && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    {durationOptions.find(d => d.value === formData.assignmentType)?.description}
                  </small>
                )}
              </div>
              
              {/* Assigned Date */}
              <div className="form-group">
                <label>Assignment Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.assignedDate}
                  onChange={(e) => setFormData({...formData, assignedDate: e.target.value})}
                />
              </div>
              
              {/* Start Time */}
              <div className="form-group">
                <label>Shift Start Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={formData.startTime}
                  onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                />
              </div>
              
              {/* End Time */}
              <div className="form-group">
                <label>Shift End Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={formData.endTime}
                  onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                />
              </div>
              
              {/* Assigned By */}
              <div className="form-group">
                <label>Assigned By</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.assignedBy}
                  onChange={(e) => setFormData({...formData, assignedBy: e.target.value})}
                  placeholder="Enter name of assigning authority"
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
                  <option value="Pending">Pending</option>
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
            
            {/* Assignment Preview */}
            {formData.vehicleId && formData.driverId && (
              <div className="card" style={{ 
                marginTop: '20px', 
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd'
              }}>
                <h4 style={{ color: '#0369a1', marginBottom: '10px' }}>Assignment Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div>
                    <strong>Vehicle:</strong> {getVehicleById(formData.vehicleId)?.id}
                  </div>
                  <div>
                    <strong>Driver:</strong> {getDriverById(parseInt(formData.driverId))?.name}
                  </div>
                  <div>
                    <strong>Type:</strong> {durationOptions.find(d => d.value === formData.assignmentType)?.label}
                  </div>
                  <div>
                    <strong>Shift:</strong> {formData.startTime} - {formData.endTime}
                  </div>
                  <div>
                    <strong>Next Shift:</strong> {calculateNextShift(formData.startTime, formData.assignedDate)}
                  </div>
                  <div>
                    <strong>Duration:</strong> {calculateDuration(formData.assignmentType, formData.assignedDate)}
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
              <th>Vehicle</th>
              <th>Driver</th>
              <th>Assignment</th>
              <th>Shift</th>
              <th>Next Shift</th>
              <th>Performance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentAssignments.length > 0 ? (
              currentAssignments.map((assignment) => {
                const vehicle = getVehicleById(assignment.vehicleId);
                const driver = getDriverById(assignment.driverId);
                
                return (
                  <tr key={assignment.id} style={{ transition: 'background-color 0.3s' }}>
                    <td>
                      <div>
                        <strong style={{ color: '#059669' }}>{vehicle?.id}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {vehicle?.model} • {vehicle?.capacity} seats
                          <span style={{ 
                            color: vehicle?.battery >= 50 ? '#10b981' : '#f59e0b',
                            marginLeft: '5px'
                          }}>
                            🔋 {vehicle?.battery}%
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <strong>{driver?.name}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {getDriverSpecializationIcon(driver?.type)} {driver?.license} • ⭐ {driver?.rating}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <span>{assignment.duration}</span>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          Since: {assignment.assignedDate}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <span style={{ fontWeight: 'bold' }}>{assignment.startTime} - {assignment.endTime}</span>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          Last: {assignment.lastTrip}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>
                          {assignment.nextShift}
                        </span>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          ID: {assignment.id}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            color: getSafetyScoreColor(assignment.safetyScore)
                          }}>
                            {assignment.safetyScore}%
                          </div>
                          <div style={{ fontSize: '10px', color: '#6b7280' }}>
                            Safety
                          </div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            color: getFuelEfficiencyColor(assignment.fuelEfficiency)
                          }}>
                            {assignment.fuelEfficiency}%
                          </div>
                          <div style={{ fontSize: '10px', color: '#6b7280' }}>
                            Efficiency
                          </div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            color: '#6b7280'
                          }}>
                            {assignment.tripsCompleted}
                          </div>
                          <div style={{ fontSize: '10px', color: '#6b7280' }}>
                            Trips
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
                          const statuses = ['Active', 'Suspended', 'Completed', 'Cancelled', 'Pending'];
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
                    {getAvailableVehicles().length > 0 && getAvailableDrivers().length > 0 && (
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

      {/* Performance Analytics */}
      <div className="card" style={{ marginTop: '20px' }}>
        <h3>Assignment Performance Analytics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '15px' }}>
          <div>
            <h5>Safety Score Distribution</h5>
            <div style={{ marginTop: '10px' }}>
              {[90, 95, 98, 100].map(threshold => {
                const count = assignments.filter(a => a.safetyScore >= threshold).length;
                const percentage = (count / assignments.length) * 100;
                return (
                  <div key={threshold} style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>{threshold}+% Safety</span>
                      <span>{count} assignments ({percentage.toFixed(1)}%)</span>
                    </div>
                    <div style={{
                      height: '8px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${percentage}%`,
                        backgroundColor: getSafetyScoreColor(threshold),
                        borderRadius: '4px'
                      }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <h5>Driver-Vehicle Compatibility</h5>
            <div style={{ marginTop: '10px' }}>
              {availableVehicles.slice(0, 4).map(vehicle => {
                const compatibleDrivers = getCompatibleDrivers(vehicle.id);
                const assignedDriver = assignments.find(a => a.vehicleId === vehicle.id && a.status === 'Active');
                const driver = assignedDriver ? getDriverById(assignedDriver.driverId) : null;
                const isCompatible = driver && compatibleDrivers.some(d => d.id === driver.id);
                
                return (
                  <div key={vehicle.id} style={{ 
                    marginBottom: '10px',
                    padding: '10px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    backgroundColor: assignedDriver ? (isCompatible ? '#f0fdf4' : '#fef3c7') : '#f9fafb'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 'bold' }}>{vehicle.id}</span>
                      {assignedDriver ? (
                        <span style={{ 
                          color: isCompatible ? '#10b981' : '#f59e0b',
                          fontSize: '12px'
                        }}>
                          {isCompatible ? '✓ Compatible' : '⚠️ Check Compatibility'}
                        </span>
                      ) : (
                        <span style={{ color: '#6b7280', fontSize: '12px' }}>Unassigned</span>
                      )}
                    </div>
                    {assignedDriver && (
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Driver: {driver?.name} • {compatibleDrivers.length} compatible drivers available
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Assign Modal */}
      {showBulkAssignModal && (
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
            <h3>Bulk Assignment</h3>
            <p>Assign multiple vehicles to drivers automatically.</p>
            
            <div className="card" style={{ margin: '20px 0', backgroundColor: '#f0f9ff' }}>
              <h4>Available Resources</h4>
              <div style={{ marginTop: '10px' }}>
                <p><strong>Available Vehicles:</strong> {getAvailableVehicles().length}</p>
                <p><strong>Available Drivers:</strong> {getAvailableDrivers().length}</p>
                <p><strong>Maximum Assignments:</strong> {Math.min(getAvailableVehicles().length, getAvailableDrivers().length)}</p>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4>Assignment Rules</h4>
              <div style={{ marginTop: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <input type="checkbox" defaultChecked />
                  Match by specialization (EV drivers to EV buses)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <input type="checkbox" defaultChecked />
                  Consider driver ratings and experience
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <input type="checkbox" />
                  Balance workload across drivers
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input type="checkbox" defaultChecked />
                  Daily assignment type with standard 8-hour shifts
                </label>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px' }}>
                <strong>Number of Assignments to Create:</strong>
                <select className="form-control" style={{ marginTop: '5px' }} defaultValue="3">
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </label>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={bulkAssign}
                disabled={getAvailableVehicles().length === 0 || getAvailableDrivers().length === 0}
              >
                📋 Run Bulk Assignment
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowBulkAssignModal(false)}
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
            <p>Are you sure you want to unassign this vehicle from the driver? This action cannot be undone.</p>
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

export default AssignVehicleDriver;