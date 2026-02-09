import { useState, useEffect } from 'react';

const VehicleAvailability = () => {
  // Vehicle status options
  const statusOptions = [
    { value: 'available', label: 'Available', color: '#10b981', icon: '✅' },
    { value: 'on_trip', label: 'On Trip', color: '#3b82f6', icon: '🚌' },
    { value: 'maintenance', label: 'Maintenance', color: '#ef4444', icon: '🔧' },
    { value: 'charging', label: 'Charging', color: '#f59e0b', icon: '⚡' },
    { value: 'cleaning', label: 'Cleaning', color: '#06b6d4', icon: '🧹' },
    { value: 'scheduled', label: 'Scheduled', color: '#8b5cf6', icon: '📅' },
    { value: 'out_of_service', label: 'Out of Service', color: '#6b7280', icon: '🚫' }
  ];

  // Vehicle types
  const vehicleTypes = [
    { value: 'electric_citybus', label: 'Electric City Bus', icon: '🚌', color: '#3b82f6' },
    { value: 'electric_coach', label: 'Electric Coach', icon: '🚍', color: '#10b981' },
    { value: 'electric_sleeper', label: 'Electric Sleeper', icon: '🚌💤', color: '#8b5cf6' },
    { value: 'electric_minibus', label: 'Electric Minibus', icon: '🚐', color: '#f59e0b' },
    { value: 'electric_double_decker', label: 'Electric Double Decker', icon: '🚌🚌', color: '#ec4899' },
    { value: 'electric_shuttle', label: 'Electric Shuttle', icon: '🚎', color: '#06b6d4' }
  ];

  // Maintenance types
  const maintenanceTypes = [
    { value: 'routine', label: 'Routine Check', duration: '2h', priority: 'low' },
    { value: 'scheduled', label: 'Scheduled Maintenance', duration: '4h', priority: 'medium' },
    { value: 'repair', label: 'Repair', duration: '8h', priority: 'high' },
    { value: 'battery_service', label: 'Battery Service', duration: '6h', priority: 'high' },
    { value: 'tire_change', label: 'Tire Change', duration: '3h', priority: 'medium' },
    { value: 'cleaning', label: 'Deep Cleaning', duration: '5h', priority: 'low' }
  ];

  // Real-time vehicle data
  const initialVehicles = [
    {
      id: 'EV-001',
      type: 'electric_citybus',
      model: 'BYD K9M',
      registration: 'EV-001',
      status: 'available',
      location: { name: 'Depot A', type: 'depot', lat: 40.7128, lng: -74.0060 },
      battery: 85,
      range: 297,
      odometer: 15200,
      capacity: 50,
      currentPassengers: 0,
      lastTrip: '2024-01-14 18:30',
      nextTrip: '2024-01-15 08:00',
      maintenance: { last: '2024-01-10', next: '2024-02-10', dueDays: 26 },
      driver: 'Robert Chen',
      temperature: 22,
      alerts: [],
      lastUpdate: '10:30 AM'
    },
    {
      id: 'EV-002',
      type: 'electric_coach',
      model: 'Yutong E12',
      registration: 'EV-002',
      status: 'on_trip',
      location: { name: 'I-90 near Chicago', type: 'route', lat: 41.8781, lng: -87.6298 },
      battery: 65,
      range: 227,
      odometer: 9800,
      capacity: 45,
      currentPassengers: 42,
      lastTrip: '2024-01-14 20:00',
      nextTrip: 'Currently Active',
      maintenance: { last: '2024-01-12', next: '2024-02-12', dueDays: 28 },
      driver: 'Maria Garcia',
      temperature: 24,
      alerts: ['Battery below 70%'],
      lastUpdate: '10:45 AM'
    },
    {
      id: 'EV-003',
      type: 'electric_sleeper',
      model: 'Proterra ZX5',
      registration: 'EV-003',
      status: 'charging',
      location: { name: 'Charging Station #3', type: 'charging', lat: 42.3601, lng: -71.0589 },
      battery: 40,
      range: 160,
      odometer: 12500,
      capacity: 60,
      currentPassengers: 0,
      lastTrip: '2024-01-14 22:00',
      nextTrip: '2024-01-15 14:00',
      maintenance: { last: '2024-01-05', next: '2024-02-05', dueDays: 21 },
      driver: 'James Wilson',
      temperature: 20,
      alerts: ['Fast charging in progress'],
      lastUpdate: '10:15 AM'
    },
    {
      id: 'EV-004',
      type: 'electric_minibus',
      model: 'VDL Citea SLF-120',
      registration: 'EV-004',
      status: 'maintenance',
      location: { name: 'Maintenance Bay #2', type: 'workshop', lat: 39.9526, lng: -75.1652 },
      battery: 100,
      range: 250,
      odometer: 8500,
      capacity: 40,
      currentPassengers: 0,
      lastTrip: '2024-01-12 17:00',
      nextTrip: '2024-01-16 09:00',
      maintenance: { last: '2024-01-15', next: '2024-02-15', dueDays: 31, type: 'battery_service' },
      driver: 'Sarah Johnson',
      temperature: 18,
      alerts: ['Battery calibration', 'Scheduled maintenance'],
      lastUpdate: '09:30 AM'
    },
    {
      id: 'EV-005',
      type: 'electric_citybus',
      model: 'Solaris Urbino 12',
      registration: 'EV-005',
      status: 'on_trip',
      location: { name: 'Route 45 - Downtown', type: 'route', lat: 34.0522, lng: -118.2437 },
      battery: 90,
      range: 315,
      odometer: 11200,
      capacity: 55,
      currentPassengers: 48,
      lastTrip: '2024-01-14 19:00',
      nextTrip: 'Currently Active',
      maintenance: { last: '2024-01-08', next: '2024-02-08', dueDays: 24 },
      driver: 'Michael Brown',
      temperature: 26,
      alerts: [],
      lastUpdate: '10:50 AM'
    },
    {
      id: 'EV-006',
      type: 'electric_double_decker',
      model: 'Alexander Dennis Enviro400EV',
      registration: 'EV-006',
      status: 'available',
      location: { name: 'Depot B', type: 'depot', lat: 51.5074, lng: -0.1278 },
      battery: 55,
      range: 220,
      odometer: 18900,
      capacity: 80,
      currentPassengers: 0,
      lastTrip: '2024-01-14 21:00',
      nextTrip: '2024-01-15 12:00',
      maintenance: { last: '2024-01-03', next: '2024-02-03', dueDays: 19 },
      driver: 'Lisa Martinez',
      temperature: 16,
      alerts: ['Maintenance due soon'],
      lastUpdate: '10:20 AM'
    },
    {
      id: 'EV-007',
      type: 'electric_coach',
      model: 'BYD C9',
      registration: 'EV-007',
      status: 'cleaning',
      location: { name: 'Cleaning Bay #1', type: 'cleaning', lat: 37.7749, lng: -122.4194 },
      battery: 75,
      range: 300,
      odometer: 14500,
      capacity: 45,
      currentPassengers: 0,
      lastTrip: '2024-01-14 23:00',
      nextTrip: '2024-01-15 10:00',
      maintenance: { last: '2024-01-14', next: '2024-02-14', dueDays: 30 },
      driver: 'David Lee',
      temperature: 22,
      alerts: ['Scheduled cleaning'],
      lastUpdate: '09:45 AM'
    },
    {
      id: 'EV-008',
      type: 'electric_shuttle',
      model: 'New Flyer Xcelsior CHARGE',
      registration: 'EV-008',
      status: 'scheduled',
      location: { name: 'Terminal 3', type: 'terminal', lat: 32.7157, lng: -117.1611 },
      battery: 95,
      range: 200,
      odometer: 7600,
      capacity: 30,
      currentPassengers: 0,
      lastTrip: '2024-01-13 17:00',
      nextTrip: '2024-01-15 07:00',
      maintenance: { last: '2024-01-07', next: '2024-02-07', dueDays: 23 },
      driver: 'Emily Davis',
      temperature: 28,
      alerts: ['Scheduled for next trip'],
      lastUpdate: '10:00 AM'
    },
  ];

  const [vehicles, setVehicles] = useState(initialVehicles);
  const [filteredVehicles, setFilteredVehicles] = useState(initialVehicles);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [maintenanceData, setMaintenanceData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [batteryFilter, setBatteryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('status');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'list', 'map'
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setVehicles(prevVehicles => 
        prevVehicles.map(vehicle => {
          const randomUpdate = Math.random();
          let updatedVehicle = { ...vehicle };

          // Update battery for non-maintenance vehicles
          if (vehicle.status !== 'maintenance' && vehicle.status !== 'out_of_service') {
            if (vehicle.status === 'charging') {
              // Increase battery while charging
              updatedVehicle.battery = Math.min(vehicle.battery + 5, 100);
              if (updatedVehicle.battery === 100) {
                updatedVehicle.status = 'available';
                updatedVehicle.location = { name: 'Depot A', type: 'depot', lat: 40.7128, lng: -74.0060 };
                updatedVehicle.alerts = updatedVehicle.alerts.filter(a => !a.includes('charging'));
              }
            } else if (vehicle.status === 'on_trip') {
              // Decrease battery while on trip
              updatedVehicle.battery = Math.max(vehicle.battery - 0.5, 10);
              updatedVehicle.range = Math.round((updatedVehicle.battery / 100) * 350);
              
              // Update location for vehicles on trip
              if (vehicle.location.type === 'route') {
                const latChange = (Math.random() - 0.5) * 0.01;
                const lngChange = (Math.random() - 0.5) * 0.01;
                updatedVehicle.location.lat += latChange;
                updatedVehicle.location.lng += lngChange;
              }
            }
          }

          // Random status changes
          if (randomUpdate > 0.95 && vehicle.status === 'available') {
            updatedVehicle.status = 'on_trip';
            updatedVehicle.location = { name: 'Route ' + Math.floor(Math.random() * 100), type: 'route', lat: 40.7128 + (Math.random() - 0.5) * 1, lng: -74.0060 + (Math.random() - 0.5) * 1 };
            updatedVehicle.currentPassengers = Math.floor(Math.random() * vehicle.capacity * 0.9);
          } else if (randomUpdate > 0.98 && vehicle.status === 'on_trip') {
            updatedVehicle.status = 'available';
            updatedVehicle.location = { name: 'Depot A', type: 'depot', lat: 40.7128, lng: -74.0060 };
            updatedVehicle.currentPassengers = 0;
          }

          // Update maintenance due days
          if (vehicle.maintenance.dueDays > 0) {
            updatedVehicle.maintenance.dueDays = vehicle.maintenance.dueDays - 0.0007; // ~1 day per interval
          }

          // Add alerts for low battery
          if (vehicle.battery <= 30 && !vehicle.alerts.some(a => a.includes('battery'))) {
            updatedVehicle.alerts = [...vehicle.alerts, 'Low battery - needs charging'];
          }

          updatedVehicle.lastUpdate = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          return updatedVehicle;
        })
      );
      
      setLastRefresh(new Date());
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Real-time filtering and sorting
  useEffect(() => {
    let result = vehicles;

    // Search filter
    if (searchTerm) {
      result = result.filter(vehicle =>
        vehicle.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.registration.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.driver.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(vehicle => vehicle.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'All') {
      result = result.filter(vehicle => vehicle.type === typeFilter);
    }

    // Battery filter
    if (batteryFilter !== 'All') {
      switch (batteryFilter) {
        case 'critical':
          result = result.filter(vehicle => vehicle.battery <= 20);
          break;
        case 'low':
          result = result.filter(vehicle => vehicle.battery > 20 && vehicle.battery <= 50);
          break;
        case 'medium':
          result = result.filter(vehicle => vehicle.battery > 50 && vehicle.battery <= 80);
          break;
        case 'high':
          result = result.filter(vehicle => vehicle.battery > 80);
          break;
      }
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'status':
          const statusOrder = ['available', 'scheduled', 'on_trip', 'charging', 'cleaning', 'maintenance', 'out_of_service'];
          return statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
        case 'battery':
          return b.battery - a.battery;
        case 'range':
          return b.range - a.range;
        case 'maintenance':
          return a.maintenance.dueDays - b.maintenance.dueDays;
        case 'capacity':
          return b.capacity - a.capacity;
        default:
          return 0;
      }
    });

    setFilteredVehicles(result);
    setCurrentPage(1);
  }, [vehicles, searchTerm, statusFilter, typeFilter, batteryFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentVehicles = filteredVehicles.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);

  const handleStatusChange = (vehicleId, newStatus) => {
    setVehicles(prevVehicles =>
      prevVehicles.map(vehicle =>
        vehicle.id === vehicleId ? { 
          ...vehicle, 
          status: newStatus,
          lastUpdate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        } : vehicle
      )
    );
  };

  const handleMaintenanceSchedule = (vehicleId, maintenanceData) => {
    setVehicles(prevVehicles =>
      prevVehicles.map(vehicle =>
        vehicle.id === vehicleId ? { 
          ...vehicle, 
          status: 'maintenance',
          maintenance: {
            ...vehicle.maintenance,
            type: maintenanceData.type,
            notes: maintenanceData.notes,
            estimatedCompletion: maintenanceData.completionDate
          },
          alerts: [...vehicle.alerts, `Scheduled for ${maintenanceData.type}`],
          lastUpdate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        } : vehicle
      )
    );
    setShowMaintenanceModal(false);
  };

  const getStatusColor = (statusValue) => {
    const status = statusOptions.find(s => s.value === statusValue);
    return status ? status.color : '#6b7280';
  };

  const getStatusIcon = (statusValue) => {
    const status = statusOptions.find(s => s.value === statusValue);
    return status ? status.icon : '❓';
  };

  const getTypeIcon = (typeValue) => {
    const type = vehicleTypes.find(t => t.value === typeValue);
    return type ? type.icon : '🚌';
  };

  const getBatteryColor = (level) => {
    if (level >= 70) return '#10b981';
    if (level >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getBatteryIcon = (level) => {
    if (level >= 90) return '🔋';
    if (level >= 60) return '🔋';
    if (level >= 30) return '🔋';
    return '🪫';
  };

  const getMaintenanceColor = (dueDays) => {
    if (dueDays <= 7) return '#ef4444';
    if (dueDays <= 14) return '#f59e0b';
    return '#10b981';
  };

  const getLocationIcon = (locationType) => {
    switch (locationType) {
      case 'depot': return '🏠';
      case 'route': return '🛣️';
      case 'charging': return '⚡';
      case 'workshop': return '🔧';
      case 'cleaning': return '🧹';
      case 'terminal': return '🚉';
      default: return '📍';
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setTypeFilter('All');
    setBatteryFilter('All');
    setSortBy('status');
  };

  const getVehicleStats = () => {
    const available = vehicles.filter(v => v.status === 'available').length;
    const onTrip = vehicles.filter(v => v.status === 'on_trip').length;
    const maintenance = vehicles.filter(v => v.status === 'maintenance').length;
    const charging = vehicles.filter(v => v.status === 'charging').length;
    const totalBattery = vehicles.reduce((sum, v) => sum + v.battery, 0);
    const avgBattery = Math.round(totalBattery / vehicles.length);
    
    return {
      total: vehicles.length,
      available,
      onTrip,
      maintenance,
      charging,
      utilization: Math.round((onTrip / vehicles.length) * 100),
      avgBattery,
      lowBattery: vehicles.filter(v => v.battery <= 30).length
    };
  };

  const renderBatteryIndicator = (level) => {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span style={{ fontSize: '14px' }}>{getBatteryIcon(level)}</span>
        <div style={{ flex: 1 }}>
          <div style={{
            height: '8px',
            backgroundColor: '#e5e7eb',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${level}%`,
              backgroundColor: getBatteryColor(level),
              borderRadius: '4px'
            }}></div>
          </div>
        </div>
        <span style={{ 
          fontSize: '12px', 
          fontWeight: 'bold',
          color: getBatteryColor(level)
        }}>
          {level}%
        </span>
      </div>
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1>Vehicle Availability</h1>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '5px' }}>
            Real-time fleet monitoring and availability tracking
            {autoRefresh && (
              <span style={{ color: '#10b981', marginLeft: '10px' }}>
                🔄 Live updates • Last refresh: {lastRefresh.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn" 
            onClick={resetFilters}
            style={{ backgroundColor: '#6b7280', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Reset Filters
          </button>
          <button 
            className="btn"
            onClick={() => setAutoRefresh(!autoRefresh)}
            style={{ backgroundColor: autoRefresh ? '#10b981' : '#6b7280', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            {autoRefresh ? '🔄 Auto On' : '⏸️ Auto Off'}
          </button>
          <button 
            className="btn"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            style={{ backgroundColor: '#3b82f6', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            {viewMode === 'grid' ? '📋 List View' : '🟦 Grid View'}
          </button>
        </div>
      </div>

      {/* Vehicle Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Total Fleet</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6', margin: 0 }}>
            {getVehicleStats().total}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {vehicleTypes.length} vehicle types
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Available Now</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
            {getVehicleStats().available}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {getVehicleStats().utilization}% utilization
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>Average Battery</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: getBatteryColor(getVehicleStats().avgBattery), margin: 0 }}>
            {getVehicleStats().avgBattery}%
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {getVehicleStats().lowBattery} vehicles need charging
          </div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#6b7280' }}>On Trip</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', margin: 0 }}>
            {getVehicleStats().onTrip}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
            {vehicles.filter(v => v.status === 'on_trip').reduce((sum, v) => sum + v.currentPassengers, 0)} passengers
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Search Vehicles</label>
            <input
              type="text"
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              placeholder="Search by ID, model, or driver..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Status Filter</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              {statusOptions.map(status => (
                <option key={status.value} value={status.value}>
                  {status.icon} {status.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Type Filter</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Types</option>
              {vehicleTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Battery Level</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={batteryFilter}
              onChange={(e) => setBatteryFilter(e.target.value)}
            >
              <option value="All">All Levels</option>
              <option value="critical">Critical (&lt;20%)</option>
              <option value="low">Low (20-50%)</option>
              <option value="medium">Medium (50-80%)</option>
              <option value="high">High (&gt;80%)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Sort By</label>
            <select
              style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="status">Status</option>
              <option value="battery">Battery Level</option>
              <option value="range">Range</option>
              <option value="maintenance">Maintenance Due</option>
              <option value="capacity">Capacity</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredVehicles.length} of {vehicles.length} vehicles
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusOptions.find(s => s.value === statusFilter)?.label}`}
          {typeFilter !== 'All' && ` • Type: ${vehicleTypes.find(t => t.value === typeFilter)?.label}`}
          {batteryFilter !== 'All' && ` • Battery: ${batteryFilter.charAt(0).toUpperCase() + batteryFilter.slice(1)}`}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '20px' }}>Fleet Overview</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '20px' 
          }}>
            {currentVehicles.map((vehicle) => {
              const status = statusOptions.find(s => s.value === vehicle.status);
              const type = vehicleTypes.find(t => t.value === vehicle.type);
              
              return (
                <div 
                  key={vehicle.id} 
                  style={{ 
                    backgroundColor: 'white',
                    padding: '20px',
                    borderRadius: '10px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    cursor: 'pointer',
                    border: `2px solid ${status?.color || '#e5e7eb'}`,
                    transition: 'all 0.3s',
                    ':hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }
                  }}
                  onClick={() => {
                    setSelectedVehicle(vehicle);
                    setShowDetails(true);
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <div>
                      <h4 style={{ color: '#3b82f6', margin: 0 }}>{vehicle.id}</h4>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>{vehicle.model}</div>
                    </div>
                    <div style={{ 
                      padding: '4px 12px',
                      backgroundColor: status?.color,
                      color: 'white',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {status?.icon} {status?.label}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                    <span style={{ fontSize: '20px' }}>{type?.icon}</span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{type?.label}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {getLocationIcon(vehicle.location.type)} {vehicle.location.name}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                      <span>Battery & Range</span>
                      <span>{vehicle.range}km</span>
                    </div>
                    {renderBatteryIndicator(vehicle.battery)}
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Capacity</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>
                        {vehicle.currentPassengers}/{vehicle.capacity}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Odometer</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>
                        {vehicle.odometer.toLocaleString()}km
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Driver</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{vehicle.driver}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Next Trip</div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{vehicle.nextTrip}</div>
                    </div>
                  </div>
                  
                  {vehicle.alerts.length > 0 && (
                    <div style={{ 
                      backgroundColor: '#fef3c7',
                      padding: '8px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      color: '#92400e'
                    }}>
                      ⚠️ {vehicle.alerts[0]}
                      {vehicle.alerts.length > 1 && ` (+${vehicle.alerts.length - 1} more)`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Vehicle</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Type</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Battery & Range</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Location</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Maintenance</th>
                <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentVehicles.map((vehicle) => {
                const status = statusOptions.find(s => s.value === vehicle.status);
                const type = vehicleTypes.find(t => t.value === vehicle.type);
                
                return (
                  <tr key={vehicle.id} style={{ transition: 'background-color 0.3s', ':hover': { backgroundColor: '#f9fafb' } }}>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div>
                        <strong style={{ color: '#3b82f6' }}>{vehicle.id}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {vehicle.model} • {vehicle.capacity} seats
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                          Driver: {vehicle.driver} • Next: {vehicle.nextTrip}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ fontSize: '20px' }}>{type?.icon}</span>
                        <div>
                          <div>{type?.label}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            {vehicle.odometer.toLocaleString()}km
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb', minWidth: '150px' }}>
                      {renderBatteryIndicator(vehicle.battery)}
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Range: {vehicle.range}km • Temp: {vehicle.temperature}°C
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span>{getLocationIcon(vehicle.location.type)}</span>
                        <div>
                          <div>{vehicle.location.name}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            Passengers: {vehicle.currentPassengers}/{vehicle.capacity}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ fontSize: '16px' }}>{status?.icon}</span>
                        <div>
                          <div
                            style={{  
                              backgroundColor: status?.color,
                              color: 'white',
                              padding: '2px 8px',
                              borderRadius: '10px',
                              fontSize: '12px',
                              fontWeight: 'bold',
                              display: 'inline-block'
                            }}
                          >
                            {status?.label}
                          </div>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                            Updated: {vehicle.lastUpdate}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div
                        style={{
                          backgroundColor: getMaintenanceColor(vehicle.maintenance.dueDays),
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          display: 'inline-block'
                        }}
                      >
                        Due in {Math.floor(vehicle.maintenance.dueDays)} days
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Last: {vehicle.maintenance.last}
                      </div>
                    </td>
                    <td style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          style={{ backgroundColor: '#3b82f6', color: 'white', padding: '6px 12px', border: 'none', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}
                          onClick={() => {
                            setSelectedVehicle(vehicle);
                            setShowDetails(true);
                          }}
                        >
                          Details
                        </button>
                        <button 
                          style={{ backgroundColor: '#ef4444', color: 'white', padding: '6px 12px', border: 'none', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}
                          onClick={() => {
                            setSelectedVehicle(vehicle);
                            setShowMaintenanceModal(true);
                          }}
                        >
                          Maintenance
                        </button>
                      </div>
                      <select
                        style={{ marginTop: '8px', width: '100%', padding: '6px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
                        value={vehicle.status}
                        onChange={(e) => handleStatusChange(vehicle.id, e.target.value)}
                      >
                        {statusOptions.map(status => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {filteredVehicles.length > itemsPerPage && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginTop: '20px' }}>
          <button 
            style={{ backgroundColor: currentPage === 1 ? '#e5e7eb' : '#3b82f6', color: currentPage === 1 ? '#9ca3af' : 'white', padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <div style={{ color: '#6b7280' }}>
            Page {currentPage} of {totalPages}
          </div>
          <button 
            style={{ backgroundColor: currentPage === totalPages ? '#e5e7eb' : '#3b82f6', color: currentPage === totalPages ? '#9ca3af' : 'white', padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {/* Vehicle Details Modal */}
      {showDetails && selectedVehicle && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>{selectedVehicle.id} Details</h2>
              <button 
                onClick={() => setShowDetails(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Basic Info</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Model</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.model}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Type</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{vehicleTypes.find(t => t.value === selectedVehicle.type)?.label}</div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Registration</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.registration}</div>
                </div>
              </div>
              
              <div>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Current Status</h4>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Status</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: getStatusColor(selectedVehicle.status) }}>
                    {getStatusIcon(selectedVehicle.status)} {statusOptions.find(s => s.value === selectedVehicle.status)?.label}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Location</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                    {getLocationIcon(selectedVehicle.location.type)} {selectedVehicle.location.name}
                  </div>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Driver</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.driver}</div>
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Battery & Range</h4>
              {renderBatteryIndicator(selectedVehicle.battery)}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Current Range</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.range} km</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Temperature</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.temperature}°C</div>
                </div>
              </div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Schedule</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Last Trip</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.lastTrip}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Next Trip</div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{selectedVehicle.nextTrip}</div>
                </div>
              </div>
            </div>
            
            {selectedVehicle.alerts.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#6b7280' }}>Alerts</h4>
                <div style={{ backgroundColor: '#fef3c7', padding: '10px', borderRadius: '6px' }}>
                  {selectedVehicle.alerts.map((alert, index) => (
                    <div key={index} style={{ marginBottom: '5px' }}>⚠️ {alert}</div>
                  ))}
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
                  setShowMaintenanceModal(true);
                }}
                style={{ backgroundColor: '#ef4444', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Schedule Maintenance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Maintenance Modal */}
      {showMaintenanceModal && selectedVehicle && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', maxWidth: '500px', width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>Schedule Maintenance</h2>
              <button 
                onClick={() => setShowMaintenanceModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#3b82f6' }}>{selectedVehicle.id}</div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>{selectedVehicle.model}</div>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Maintenance Type</label>
              <select
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={maintenanceData.type || ''}
                onChange={(e) => setMaintenanceData({...maintenanceData, type: e.target.value})}
              >
                <option value="">Select type</option>
                {maintenanceTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label} ({type.duration}, {type.priority} priority)
                  </option>
                ))}
              </select>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Completion Date</label>
              <input
                type="date"
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }}
                value={maintenanceData.completionDate || ''}
                onChange={(e) => setMaintenanceData({...maintenanceData, completionDate: e.target.value})}
              />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Notes</label>
              <textarea
                style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', minHeight: '100px' }}
                placeholder="Add any additional notes or instructions..."
                value={maintenanceData.notes || ''}
                onChange={(e) => setMaintenanceData({...maintenanceData, notes: e.target.value})}
              />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button 
                onClick={() => setShowMaintenanceModal(false)}
                style={{ backgroundColor: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={() => handleMaintenanceSchedule(selectedVehicle.id, maintenanceData)}
                style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Schedule Maintenance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleAvailability;