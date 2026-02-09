import { useState, useEffect } from 'react';

const TripStatus = () => {
  // Trip progress stages
  const tripStages = [
    { stage: 1, name: 'Scheduled', icon: '📅', description: 'Trip is scheduled' },
    { stage: 2, name: 'Boarding', icon: '👥', description: 'Passengers boarding' },
    { stage: 3, name: 'Departure', icon: '🚀', description: 'Trip has departed' },
    { stage: 4, name: 'In Transit', icon: '🚌', description: 'Currently on route' },
    { stage: 5, name: 'Arrival', icon: '🏁', description: 'Arriving at destination' },
    { stage: 6, name: 'Completed', icon: '✅', description: 'Trip completed' }
  ];

  // Status options with colors
  const statusOptions = [
    { value: 'on_time', label: 'On Time', color: '#10b981', icon: '✅' },
    { value: 'delayed', label: 'Delayed', color: '#f59e0b', icon: '⏰' },
    { value: 'early', label: 'Early', color: '#3b82f6', icon: '⚡' },
    { value: 'cancelled', label: 'Cancelled', color: '#ef4444', icon: '❌' },
    { value: 'diverted', label: 'Diverted', color: '#8b5cf6', icon: '🔄' },
    { value: 'emergency', label: 'Emergency', color: '#dc2626', icon: '🚨' }
  ];

  // Real-time trip data with detailed information
  const initialTrips = [
    {
      id: 'TR-2024-001',
      route: { from: 'New York', to: 'Boston', distance: '340km', stops: 4, duration: '4h 15m' },
      vehicle: { id: 'EV-001', model: 'BYD K9M', capacity: 50, type: 'Electric City Bus' },
      driver: { id: 1, name: 'Robert Chen', license: 'DL-2023-001', rating: 4.8 },
      schedule: { departure: '08:00', arrival: '12:15', date: '2024-01-15' },
      status: 'on_time',
      progress: 3,
      currentLocation: { lat: 41.8781, lng: -87.6298, address: 'I-90 near Chicago', percentage: 45 },
      passengers: { total: 42, boarded: 42, onboard: 42 },
      speed: 68,
      battery: 65,
      estimatedArrival: '12:10',
      delay: -5,
      lastUpdate: '10:30 AM',
      alerts: [],
      temperature: 22,
      weather: 'Clear',
      nextStop: 'Springfield, MA - ETA: 11:30 AM'
    },
    {
      id: 'TR-2024-002',
      route: { from: 'Los Angeles', to: 'San Francisco', distance: '560km', stops: 6, duration: '6h 30m' },
      vehicle: { id: 'EV-002', model: 'Yutong E12', capacity: 45, type: 'Electric Coach' },
      driver: { id: 2, name: 'Maria Garcia', license: 'DL-2023-002', rating: 4.9 },
      schedule: { departure: '10:00', arrival: '16:30', date: '2024-01-15' },
      status: 'delayed',
      progress: 2,
      currentLocation: { lat: 34.0522, lng: -118.2437, address: 'LA Union Station', percentage: 10 },
      passengers: { total: 38, boarded: 35, onboard: 35 },
      speed: 0,
      battery: 85,
      estimatedArrival: '17:15',
      delay: 45,
      lastUpdate: '10:45 AM',
      alerts: ['Traffic congestion on I-5', 'Additional boarding time required'],
      temperature: 24,
      weather: 'Sunny',
      nextStop: 'Bakersfield, CA - ETA: 12:30 PM'
    },
    {
      id: 'TR-2024-003',
      route: { from: 'Chicago', to: 'Detroit', distance: '280km', stops: 3, duration: '3h 45m' },
      vehicle: { id: 'EV-003', model: 'Proterra ZX5', capacity: 60, type: 'Electric Sleeper' },
      driver: { id: 3, name: 'James Wilson', license: 'DL-2023-003', rating: 4.5 },
      schedule: { departure: '14:00', arrival: '17:45', date: '2024-01-15' },
      status: 'on_time',
      progress: 4,
      currentLocation: { lat: 42.3314, lng: -83.0458, address: 'I-94 near Detroit', percentage: 85 },
      passengers: { total: 52, boarded: 52, onboard: 52 },
      speed: 72,
      battery: 40,
      estimatedArrival: '17:40',
      delay: -5,
      lastUpdate: '10:15 AM',
      alerts: ['Low battery - charging scheduled'],
      temperature: 18,
      weather: 'Cloudy',
      nextStop: 'Detroit Downtown - ETA: 17:40'
    },
    {
      id: 'TR-2024-004',
      route: { from: 'Miami', to: 'Orlando', distance: '320km', stops: 5, duration: '4h 00m' },
      vehicle: { id: 'EV-004', model: 'VDL Citea SLF-120', capacity: 40, type: 'Electric Minibus' },
      driver: { id: 4, name: 'Sarah Johnson', license: 'DL-2023-004', rating: 4.7 },
      schedule: { departure: '06:00', arrival: '10:00', date: '2024-01-15' },
      status: 'completed',
      progress: 6,
      currentLocation: { lat: 28.5383, lng: -81.3792, address: 'Orlando Terminal', percentage: 100 },
      passengers: { total: 35, boarded: 35, onboard: 0 },
      speed: 0,
      battery: 30,
      estimatedArrival: '09:55',
      delay: -5,
      lastUpdate: '09:55 AM',
      alerts: [],
      temperature: 26,
      weather: 'Sunny',
      nextStop: 'Trip Completed'
    },
    {
      id: 'TR-2024-005',
      route: { from: 'Seattle', to: 'Portland', distance: '280km', stops: 4, duration: '3h 30m' },
      vehicle: { id: 'EV-005', model: 'Solaris Urbino 12', capacity: 55, type: 'Electric City Bus' },
      driver: { id: 5, name: 'Michael Brown', license: 'DL-2023-005', rating: 4.3 },
      schedule: { departure: '16:00', arrival: '19:30', date: '2024-01-15' },
      status: 'early',
      progress: 1,
      currentLocation: { lat: 47.6062, lng: -122.3321, address: 'Seattle Bus Depot', percentage: 0 },
      passengers: { total: 48, boarded: 30, onboard: 30 },
      speed: 0,
      battery: 90,
      estimatedArrival: '19:15',
      delay: -15,
      lastUpdate: '10:00 AM',
      alerts: ['Early departure possible'],
      temperature: 14,
      weather: 'Rain',
      nextStop: 'Tacoma, WA - ETA: 17:15'
    },
    {
      id: 'TR-2024-006',
      route: { from: 'Dallas', to: 'Houston', distance: '380km', stops: 5, duration: '4h 30m' },
      vehicle: { id: 'EV-006', model: 'Alexander Dennis Enviro400EV', capacity: 80, type: 'Electric Double Decker' },
      driver: { id: 6, name: 'Lisa Martinez', license: 'DL-2023-006', rating: 4.8 },
      schedule: { departure: '12:00', arrival: '16:30', date: '2024-01-15' },
      status: 'diverted',
      progress: 4,
      currentLocation: { lat: 30.2672, lng: -97.7431, address: 'Austin Bypass Road', percentage: 50 },
      passengers: { total: 68, boarded: 68, onboard: 68 },
      speed: 55,
      battery: 55,
      estimatedArrival: '17:45',
      delay: 75,
      lastUpdate: '10:50 AM',
      alerts: ['Road closure on I-45', 'Alternative route activated', 'Extended travel time'],
      temperature: 20,
      weather: 'Clear',
      nextStop: 'College Station, TX - ETA: 14:30'
    },
  ];

  const [trips, setTrips] = useState(initialTrips);
  const [filteredTrips, setFilteredTrips] = useState(initialTrips);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showTripDetails, setShowTripDetails] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateData, setUpdateData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [progressFilter, setProgressFilter] = useState('All');
  const [sortBy, setSortBy] = useState('estimatedArrival');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showMapView, setShowMapView] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setTrips(prevTrips => 
        prevTrips.map(trip => {
          // Skip completed trips
          if (trip.progress === 6) return trip;

          const randomUpdate = Math.random();
          
          // Simulate progress updates
          let updatedTrip = { ...trip };
          
          // Update progress based on current stage
          if (trip.progress < 6 && randomUpdate > 0.7) {
            updatedTrip.progress = Math.min(trip.progress + 1, 6);
          }

          // Update location percentage for in-transit trips
          if (trip.progress >= 3 && trip.progress <= 5) {
            const increment = Math.random() * 5;
            updatedTrip.currentLocation.percentage = Math.min(
              trip.currentLocation.percentage + increment,
              100
            );
          }

          // Update speed and battery for in-transit trips
          if (trip.progress >= 3 && trip.progress <= 5) {
            updatedTrip.speed = Math.floor(60 + Math.random() * 20);
            updatedTrip.battery = Math.max(trip.battery - Math.random() * 2, 10);
          }

          // Update estimated arrival
          if (trip.status === 'on_time' || trip.status === 'early') {
            const delayChange = Math.random() > 0.7 ? -Math.floor(Math.random() * 5) : 0;
            updatedTrip.delay = Math.min(trip.delay + delayChange, 0);
          } else if (trip.status === 'delayed' || trip.status === 'diverted') {
            const delayChange = Math.random() > 0.5 ? Math.floor(Math.random() * 10) : 0;
            updatedTrip.delay = Math.max(trip.delay + delayChange, 0);
          }

          updatedTrip.lastUpdate = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          return updatedTrip;
        })
      );
      
      setLastRefresh(new Date());
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Real-time filtering and sorting
  useEffect(() => {
    let result = trips;

    // Search filter
    if (searchTerm) {
      result = result.filter(trip =>
        trip.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.route.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.route.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.vehicle.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.driver.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(trip => trip.status === statusFilter);
    }

    // Progress filter
    if (progressFilter !== 'All') {
      const progressNum = parseInt(progressFilter);
      if (progressNum === 6) {
        result = result.filter(trip => trip.progress === 6);
      } else {
        result = result.filter(trip => trip.progress >= 1 && trip.progress <= 5);
      }
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'estimatedArrival':
          return new Date(`2000-01-01T${a.estimatedArrival}`) - new Date(`2000-01-01T${b.estimatedArrival}`);
        case 'delay':
          return Math.abs(b.delay) - Math.abs(a.delay);
        case 'progress':
          return b.progress - a.progress;
        case 'passengers':
          return b.passengers.onboard - a.passengers.onboard;
        case 'lastUpdate':
          return new Date(`2000-01-01T${b.lastUpdate}`) - new Date(`2000-01-01T${a.lastUpdate}`);
        default:
          return 0;
      }
    });

    setFilteredTrips(result);
    setCurrentPage(1);
  }, [trips, searchTerm, statusFilter, progressFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTrips = filteredTrips.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredTrips.length / itemsPerPage);

  const handleUpdateTrip = (tripId, updates) => {
    setTrips(prevTrips =>
      prevTrips.map(trip =>
        trip.id === tripId ? { ...trip, ...updates } : trip
      )
    );
    setShowUpdateModal(false);
  };

  const handleStatusChange = (tripId, newStatus) => {
    const status = statusOptions.find(s => s.value === newStatus);
    if (status) {
      handleUpdateTrip(tripId, { 
        status: newStatus,
        lastUpdate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
  };

  const handleProgressChange = (tripId, newProgress) => {
    handleUpdateTrip(tripId, { 
      progress: newProgress,
      lastUpdate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  const viewTripDetails = (trip) => {
    setSelectedTrip(trip);
    setShowTripDetails(true);
  };

  const initiateUpdate = (trip) => {
    setSelectedTrip(trip);
    setUpdateData({
      status: trip.status,
      progress: trip.progress,
      delay: trip.delay,
      notes: ''
    });
    setShowUpdateModal(true);
  };

  const getStatusColor = (statusValue) => {
    const status = statusOptions.find(s => s.value === statusValue);
    return status ? status.color : '#6b7280';
  };

  const getStatusIcon = (statusValue) => {
    const status = statusOptions.find(s => s.value === statusValue);
    return status ? status.icon : '❓';
  };

  const getProgressColor = (progress) => {
    switch (progress) {
      case 1: return '#6b7280';
      case 2: return '#f59e0b';
      case 3: return '#3b82f6';
      case 4: return '#8b5cf6';
      case 5: return '#10b981';
      case 6: return '#059669';
      default: return '#9ca3af';
    }
  };

  const getDelayColor = (delay) => {
    if (delay < -10) return '#3b82f6'; // Very early
    if (delay < 0) return '#10b981'; // Early
    if (delay === 0) return '#10b981'; // On time
    if (delay <= 15) return '#f59e0b'; // Slightly delayed
    if (delay <= 30) return '#f97316'; // Moderately delayed
    return '#ef4444'; // Severely delayed
  };

  const getBatteryColor = (level) => {
    if (level >= 70) return '#10b981';
    if (level >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getSpeedColor = (speed) => {
    if (speed > 75) return '#ef4444'; // Too fast
    if (speed > 65) return '#f59e0b'; // Slightly fast
    if (speed >= 55) return '#10b981'; // Optimal
    if (speed >= 45) return '#f59e0b'; // Slow
    return '#ef4444'; // Too slow
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setProgressFilter('All');
    setSortBy('estimatedArrival');
  };

  const getTripStats = () => {
    const activeTrips = trips.filter(t => t.progress >= 2 && t.progress <= 5);
    const delayedTrips = trips.filter(t => t.delay > 0);
    const completedTrips = trips.filter(t => t.progress === 6);
    
    return {
      total: trips.length,
      active: activeTrips.length,
      delayed: delayedTrips.length,
      completed: completedTrips.length,
      onTimePercentage: trips.length > 0 
        ? Math.round((trips.filter(t => t.delay <= 0).length / trips.length) * 100)
        : 0
    };
  };

  // Render progress bar for trip
  const renderProgressBar = (trip) => {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '150px' }}>
          <div style={{ 
            width: '100%', 
            height: '8px', 
            backgroundColor: '#e5e7eb', 
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{ 
              width: `${trip.currentLocation.percentage}%`, 
              height: '100%', 
              backgroundColor: getProgressColor(trip.progress)
            }}></div>
          </div>
          <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '2px' }}>
            {trip.currentLocation.percentage}% complete
          </div>
        </div>
        <span style={{ fontSize: '12px', color: getProgressColor(trip.progress) }}>
          {tripStages[trip.progress - 1]?.icon} {tripStages[trip.progress - 1]?.name}
        </span>
      </div>
    );
  };

  // Render mini map or location indicator
  const renderLocationIndicator = (trip) => {
    if (trip.progress === 6) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{ color: '#10b981' }}>🏁</span>
          <span style={{ fontSize: '12px', color: '#6b7280' }}>Arrived</span>
        </div>
      );
    }

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span style={{ color: '#3b82f6' }}>📍</span>
        <span style={{ fontSize: '12px', color: '#6b7280' }}>
          {trip.currentLocation.address}
        </span>
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1>Trip Status Monitoring</h1>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '5px' }}>
            Real-time tracking and monitoring of all trips
            {autoRefresh && (
              <span style={{ color: '#10b981', marginLeft: '10px' }}>
                🔄 Auto-refresh active • Last updated: {lastRefresh.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>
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
            onClick={() => setAutoRefresh(!autoRefresh)}
            style={{ backgroundColor: autoRefresh ? '#10b981' : '#6b7280' }}
          >
            {autoRefresh ? '🔄 Auto On' : '⏸️ Auto Off'}
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setShowMapView(!showMapView)}
            style={{ backgroundColor: showMapView ? '#3b82f6' : '#6b7280' }}
          >
            {showMapView ? '📋 List View' : '🗺️ Map View'}
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => {
              // Simulate manual refresh
              setLastRefresh(new Date());
              alert('Trip data refreshed');
            }}
          >
            🔄 Refresh Now
          </button>
        </div>
      </div>

      {/* Trip Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div className="card">
          <h4>Total Trips Today</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {getTripStats().total}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            {getTripStats().active} active • {getTripStats().completed} completed
          </div>
        </div>
        <div className="card">
          <h4>Active Trips</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            {getTripStats().active}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Currently in progress
          </div>
        </div>
        <div className="card">
          <h4>On-time Performance</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: getTripStats().onTimePercentage >= 90 ? '#10b981' : '#f59e0b' }}>
            {getTripStats().onTimePercentage}%
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            {getTripStats().delayed} delayed trips
          </div>
        </div>
        <div className="card">
          <h4>Passengers Today</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {trips.reduce((sum, trip) => sum + trip.passengers.total, 0)}
          </p>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            Currently onboard: {trips.reduce((sum, trip) => sum + trip.passengers.onboard, 0)}
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Search Trips</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by ID, route, vehicle, or driver..."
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
              {statusOptions.map(status => (
                <option key={status.value} value={status.value}>
                  {status.icon} {status.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Progress Filter</label>
            <select
              className="form-control"
              value={progressFilter}
              onChange={(e) => setProgressFilter(e.target.value)}
            >
              <option value="All">All Progress</option>
              <option value="active">Active (In Progress)</option>
              {tripStages.map(stage => (
                <option key={stage.stage} value={stage.stage}>
                  {stage.icon} {stage.name}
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
              <option value="estimatedArrival">Estimated Arrival</option>
              <option value="delay">Delay (High-Low)</option>
              <option value="progress">Progress (Stage)</option>
              <option value="passengers">Passengers (High-Low)</option>
              <option value="lastUpdate">Last Update (Recent)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredTrips.length} of {trips.length} trips
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusOptions.find(s => s.value === statusFilter)?.label}`}
          {progressFilter !== 'All' && ` • Progress: ${progressFilter === 'active' ? 'Active' : tripStages.find(s => s.stage.toString() === progressFilter)?.name}`}
        </div>
      </div>

      {/* Map View */}
      {showMapView && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '20px' }}>Live Trip Map</h3>
          <div style={{ 
            backgroundColor: '#f0f9ff', 
            height: '400px', 
            borderRadius: '8px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Simulated map background */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              opacity: 0.1
            }}></div>
            
            {/* Route lines */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '20%',
              right: '20%',
              height: '4px',
              backgroundColor: '#3b82f6',
              opacity: 0.3,
              transform: 'translateY(-50%)'
            }}></div>
            
            {/* Trip markers */}
            {trips.filter(t => t.progress >= 3 && t.progress <= 5).map(trip => (
              <div
                key={trip.id}
                style={{
                  position: 'absolute',
                  left: `${trip.currentLocation.percentage}%`,
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  cursor: 'pointer'
                }}
                onClick={() => viewTripDetails(trip)}
                title={`${trip.id}: ${trip.route.from} → ${trip.route.to}`}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: getStatusColor(trip.status),
                  border: '3px solid white',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {trip.vehicle.id.split('-')[1]}
                </div>
                <div style={{
                  position: 'absolute',
                  top: '-30px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '10px',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }}>
                  {trip.driver.name.split(' ')[0]}
                </div>
              </div>
            ))}
            
            {/* Map legend */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              backgroundColor: 'rgba(255,255,255,0.9)',
              padding: '10px',
              borderRadius: '6px',
              fontSize: '12px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Live Vehicles</div>
              {trips.filter(t => t.progress >= 3 && t.progress <= 5).slice(0, 3).map(trip => (
                <div key={trip.id} style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '3px' }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: getStatusColor(trip.status)
                  }}></div>
                  <span>{trip.vehicle.id} - {trip.route.from}→{trip.route.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Trips Table */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Trip Details</th>
              <th>Vehicle & Driver</th>
              <th>Schedule</th>
              <th>Status & Progress</th>
              <th>Live Metrics</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentTrips.length > 0 ? (
              currentTrips.map((trip) => {
                const status = statusOptions.find(s => s.value === trip.status);
                const progressStage = tripStages[trip.progress - 1];
                
                return (
                  <tr key={trip.id} style={{ 
                    transition: 'background-color 0.3s',
                    backgroundColor: trip.progress === 6 ? '#f0fdf4' : 
                                   trip.status === 'emergency' ? '#fef2f2' : 'inherit'
                  }}>
                    <td>
                      <div>
                        <strong style={{ color: '#3b82f6' }}>{trip.id}</strong>
                        <div style={{ fontSize: '14px', marginTop: '5px' }}>
                          {trip.route.from} → {trip.route.to}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                          {trip.route.distance} • {trip.route.duration} • {trip.route.stops} stops
                        </div>
                        {renderLocationIndicator(trip)}
                      </div>
                    </td>
                    <td>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <span style={{ color: '#059669', fontWeight: 'bold' }}>{trip.vehicle.id}</span>
                          <span style={{ 
                            fontSize: '10px',
                            padding: '1px 4px',
                            backgroundColor: '#dcfce7',
                            color: '#166534',
                            borderRadius: '4px'
                          }}>
                            {trip.vehicle.type}
                          </span>
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                          {trip.vehicle.model} • {trip.vehicle.capacity} seats
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                          👤 {trip.driver.name} • ⭐ {trip.driver.rating}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>Departure</div>
                            <div style={{ fontWeight: 'bold' }}>{trip.schedule.departure}</div>
                          </div>
                          <span>→</span>
                          <div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>Arrival</div>
                            <div style={{ fontWeight: 'bold' }}>{trip.schedule.arrival}</div>
                          </div>
                        </div>
                        <div style={{ marginTop: '10px' }}>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>Estimated Arrival</div>
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '5px',
                            color: getDelayColor(trip.delay),
                            fontWeight: 'bold'
                          }}>
                            {trip.estimatedArrival}
                            {trip.delay !== 0 && (
                              <span style={{ fontSize: '11px' }}>
                                ({trip.delay > 0 ? '+' : ''}{trip.delay}m)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
                          <span style={{ fontSize: '16px' }}>{status?.icon}</span>
                          <span
                            className="status-badge"
                            style={{ 
                              backgroundColor: status?.color,
                              color: 'white',
                              cursor: 'pointer',
                              border: 'none',
                              fontSize: '12px',
                              padding: '4px 8px',
                              borderRadius: '12px'
                            }}
                            onClick={() => {
                              const currentIndex = statusOptions.findIndex(s => s.value === trip.status);
                              const nextIndex = (currentIndex + 1) % statusOptions.length;
                              handleStatusChange(trip.id, statusOptions[nextIndex].value);
                            }}
                          >
                            {status?.label}
                          </span>
                        </div>
                        {renderProgressBar(trip)}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '15px' }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            color: getSpeedColor(trip.speed)
                          }}>
                            {trip.speed} km/h
                          </div>
                          <div style={{ fontSize: '10px', color: '#6b7280' }}>
                            Speed
                          </div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            color: getBatteryColor(trip.battery)
                          }}>
                            🔋 {trip.battery}%
                          </div>
                          <div style={{ fontSize: '10px', color: '#6b7280' }}>
                            Battery
                          </div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            color: '#6b7280'
                          }}>
                            👥 {trip.passengers.onboard}/{trip.vehicle.capacity}
                          </div>
                          <div style={{ fontSize: '10px', color: '#6b7280' }}>
                            Onboard
                          </div>
                        </div>
                      </div>
                      <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '5px' }}>
                        Last update: {trip.lastUpdate}
                        {trip.alerts.length > 0 && (
                          <span style={{ color: '#ef4444', marginLeft: '5px' }}>
                            ⚠️ {trip.alerts.length} alert{trip.alerts.length !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <button
                          className="btn btn-secondary"
                          onClick={() => viewTripDetails(trip)}
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          📊 Details
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => initiateUpdate(trip)}
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          ✏️ Update
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => {
                            if (trip.progress < 6) {
                              handleProgressChange(trip.id, trip.progress + 1);
                            }
                          }}
                          style={{ 
                            fontSize: '12px', 
                            padding: '4px 8px',
                            backgroundColor: trip.progress < 6 ? '#3b82f6' : '#6b7280'
                          }}
                          disabled={trip.progress === 6}
                        >
                          ⏭️ Next Stage
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ color: '#6b7280' }}>
                    No trips found. {searchTerm && `Try a different search term.`}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredTrips.length > 0 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <div style={{ color: '#6b7280' }}>
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredTrips.length)} of {filteredTrips.length} trips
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

      {/* Trip Details Modal */}
      {showTripDetails && selectedTrip && (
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
          <div className="card" style={{ width: '800px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Trip Details - {selectedTrip.id}</h3>
              <button
                className="btn btn-secondary"
                onClick={() => setShowTripDetails(false)}
                style={{ padding: '5px 10px' }}
              >
                ✕
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4>Route Information</h4>
                <div style={{ backgroundColor: '#f9fafb', padding: '15px', borderRadius: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedTrip.route.from}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Departure: {selectedTrip.schedule.departure}</div>
                    </div>
                    <span style={{ fontSize: '24px', color: '#3b82f6' }}>→</span>
                    <div>
                      <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedTrip.route.to}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Arrival: {selectedTrip.schedule.arrival}</div>
                    </div>
                  </div>
                  <div style={{ 
                    height: '8px', 
                    backgroundColor: '#e5e7eb', 
                    borderRadius: '4px',
                    margin: '10px 0',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      width: `${selectedTrip.currentLocation.percentage}%`, 
                      height: '100%', 
                      backgroundColor: getProgressColor(selectedTrip.progress)
                    }}></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#6b7280' }}>
                    <span>Distance: {selectedTrip.route.distance}</span>
                    <span>Duration: {selectedTrip.route.duration}</span>
                    <span>Stops: {selectedTrip.route.stops}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4>Current Status</h4>
                <div style={{ backgroundColor: '#f0f9ff', padding: '15px', borderRadius: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                    <span style={{ fontSize: '24px' }}>{getStatusIcon(selectedTrip.status)}</span>
                    <div>
                      <div style={{ 
                        display: 'inline-block',
                        padding: '4px 12px',
                        backgroundColor: getStatusColor(selectedTrip.status),
                        color: 'white',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: 'bold'
                      }}>
                        {statusOptions.find(s => s.value === selectedTrip.status)?.label}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>
                        Stage: {tripStages[selectedTrip.progress - 1]?.name}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '10px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Next Stop</div>
                    <div style={{ fontSize: '14px', color: '#3b82f6' }}>{selectedTrip.nextStop}</div>
                  </div>
                  
                  <div style={{ marginBottom: '10px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Current Location</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>{selectedTrip.currentLocation.address}</div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Last Update</div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>{selectedTrip.lastUpdate}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '20px' }}>
              <div className="card">
                <h5>Vehicle</h5>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#059669' }}>{selectedTrip.vehicle.id}</p>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  {selectedTrip.vehicle.model} • {selectedTrip.vehicle.capacity} seats
                </div>
              </div>
              
              <div className="card">
                <h5>Driver</h5>
                <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedTrip.driver.name}</p>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  License: {selectedTrip.driver.license} • Rating: ⭐ {selectedTrip.driver.rating}
                </div>
              </div>
              
              <div className="card">
                <h5>Passengers</h5>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#8b5cf6' }}>
                  {selectedTrip.passengers.onboard}/{selectedTrip.vehicle.capacity}
                </p>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  {selectedTrip.passengers.boarded} boarded • {selectedTrip.passengers.total - selectedTrip.passengers.boarded} no-show
                </div>
              </div>
              
              <div className="card">
                <h5>Estimated Arrival</h5>
                <p style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold',
                  color: getDelayColor(selectedTrip.delay)
                }}>
                  {selectedTrip.estimatedArrival}
                </p>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  {selectedTrip.delay > 0 ? `Delayed by ${selectedTrip.delay} minutes` : 
                   selectedTrip.delay < 0 ? `Early by ${Math.abs(selectedTrip.delay)} minutes` : 'On time'}
                </div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h4>Live Metrics</h4>
                <div style={{ backgroundColor: '#f9fafb', padding: '15px', borderRadius: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Speed</div>
                      <div style={{ 
                        fontSize: '18px', 
                        fontWeight: 'bold',
                        color: getSpeedColor(selectedTrip.speed)
                      }}>
                        {selectedTrip.speed} km/h
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Battery</div>
                      <div style={{ 
                        fontSize: '18px', 
                        fontWeight: 'bold',
                        color: getBatteryColor(selectedTrip.battery)
                      }}>
                        🔋 {selectedTrip.battery}%
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Temperature</div>
                      <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                        {selectedTrip.temperature}°C
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    Weather: {selectedTrip.weather}
                  </div>
                </div>
              </div>
              
              <div>
                <h4>Alerts & Notifications</h4>
                <div style={{ backgroundColor: selectedTrip.alerts.length > 0 ? '#fef2f2' : '#f0f9ff', padding: '15px', borderRadius: '6px' }}>
                  {selectedTrip.alerts.length > 0 ? (
                    <div>
                      <div style={{ color: '#ef4444', fontWeight: 'bold', marginBottom: '10px' }}>
                        ⚠️ {selectedTrip.alerts.length} Active Alert{selectedTrip.alerts.length !== 1 ? 's' : ''}
                      </div>
                      {selectedTrip.alerts.map((alert, index) => (
                        <div key={index} style={{ 
                          padding: '8px',
                          backgroundColor: '#fee2e2',
                          borderRadius: '4px',
                          marginBottom: '5px',
                          fontSize: '12px',
                          color: '#991b1b'
                        }}>
                          {alert}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ color: '#10b981', textAlign: 'center', padding: '20px' }}>
                      ✅ No active alerts
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  initiateUpdate(selectedTrip);
                  setShowTripDetails(false);
                }}
              >
                Update Trip Status
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowTripDetails(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Trip Modal */}
      {showUpdateModal && selectedTrip && (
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
          <div className="card" style={{ width: '500px' }}>
            <h3>Update Trip Status - {selectedTrip.id}</h3>
            
            <div style={{ margin: '20px 0' }}>
              <div className="form-group">
                <label>Trip Status</label>
                <select
                  className="form-control"
                  value={updateData.status}
                  onChange={(e) => setUpdateData({...updateData, status: e.target.value})}
                >
                  {statusOptions.map(status => (
                    <option key={status.value} value={status.value}>
                      {status.icon} {status.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Progress Stage</label>
                <select
                  className="form-control"
                  value={updateData.progress}
                  onChange={(e) => setUpdateData({...updateData, progress: parseInt(e.target.value)})}
                >
                  {tripStages.map(stage => (
                    <option key={stage.stage} value={stage.stage}>
                      {stage.icon} {stage.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Delay (in minutes)</label>
                <input
                  type="number"
                  className="form-control"
                  value={updateData.delay}
                  onChange={(e) => setUpdateData({...updateData, delay: parseInt(e.target.value) || 0})}
                  placeholder="Enter delay in minutes"
                />
                <small style={{ color: '#6b7280' }}>
                  Use negative numbers for early arrival (e.g., -5 for 5 minutes early)
                </small>
              </div>
              
              <div className="form-group">
                <label>Update Notes</label>
                <textarea
                  className="form-control"
                  value={updateData.notes}
                  onChange={(e) => setUpdateData({...updateData, notes: e.target.value})}
                  placeholder="Add any notes or comments about this update..."
                  rows="3"
                />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn btn-primary"
                onClick={() => handleUpdateTrip(selectedTrip.id, {
                  ...updateData,
                  lastUpdate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                })}
              >
                Update Trip
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowUpdateModal(false)}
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

export default TripStatus;