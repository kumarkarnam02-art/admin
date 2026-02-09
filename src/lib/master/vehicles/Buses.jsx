import { useState, useEffect } from 'react';

const Buses = () => {
  // EV Bus types with specifications
  const evBusTypes = [
    { value: 'electric_sleeper', label: 'Electric Sleeper', battery: '350kWh', range: '400km', charging: 'DC Fast' },
    { value: 'electric_coach', label: 'Electric Coach', battery: '400kWh', range: '450km', charging: 'DC Fast' },
    { value: 'electric_minibus', label: 'Electric Minibus', battery: '150kWh', range: '250km', charging: 'AC Level 2' },
    { value: 'electric_citybus', label: 'Electric City Bus', battery: '300kWh', range: '350km', charging: 'DC Fast' },
    { value: 'electric_shuttle', label: 'Electric Shuttle', battery: '100kWh', range: '200km', charging: 'AC Level 2' },
    { value: 'electric_double_decker', label: 'Electric Double Decker', battery: '450kWh', range: '500km', charging: 'DC Fast' }
  ];

  // EV Charging stations
  const chargingStations = [
    'Depot A - DC Fast Charger',
    'Depot B - DC Fast Charger',
    'City Center - DC Fast Charger',
    'North Terminal - AC Level 2',
    'South Terminal - DC Fast Charger',
    'East Station - AC Level 2',
    'West Hub - DC Fast Charger'
  ];

  // Initial EV buses data
  const initialEVBuses = [
    { 
      id: 1, 
      registration: 'EV-001', 
      model: 'BYD K9M', 
      capacity: 50, 
      type: 'electric_citybus', 
      status: 'Available',
      batteryLevel: 85,
      range: 350,
      chargingStation: 'Depot A - DC Fast Charger',
      lastCharged: '2024-01-15 08:30',
      nextMaintenance: '2024-02-15',
      mileage: 12500
    },
    { 
      id: 2, 
      registration: 'EV-002', 
      model: 'Yutong E12', 
      capacity: 45, 
      type: 'electric_coach', 
      status: 'On Trip',
      batteryLevel: 65,
      range: 292,
      chargingStation: 'City Center - DC Fast Charger',
      lastCharged: '2024-01-15 06:00',
      nextMaintenance: '2024-02-10',
      mileage: 9800
    },
    { 
      id: 3, 
      registration: 'EV-003', 
      model: 'Proterra ZX5', 
      capacity: 60, 
      type: 'electric_sleeper', 
      status: 'Charging',
      batteryLevel: 40,
      range: 160,
      chargingStation: 'North Terminal - AC Level 2',
      lastCharged: '2024-01-14 22:00',
      nextMaintenance: '2024-02-20',
      mileage: 15200
    },
    { 
      id: 4, 
      registration: 'EV-004', 
      model: 'VDL Citea SLF-120', 
      capacity: 40, 
      type: 'electric_minibus', 
      status: 'Maintenance',
      batteryLevel: 100,
      range: 250,
      chargingStation: 'Depot B - DC Fast Charger',
      lastCharged: '2024-01-14 18:00',
      nextMaintenance: '2024-01-25',
      mileage: 8500
    },
    { 
      id: 5, 
      registration: 'EV-005', 
      model: 'Solaris Urbino 12', 
      capacity: 55, 
      type: 'electric_citybus', 
      status: 'Available',
      batteryLevel: 90,
      range: 315,
      chargingStation: 'South Terminal - DC Fast Charger',
      lastCharged: '2024-01-15 07:00',
      nextMaintenance: '2024-02-28',
      mileage: 11200
    },
    { 
      id: 6, 
      registration: 'EV-006', 
      model: 'Alexander Dennis Enviro400EV', 
      capacity: 80, 
      type: 'electric_double_decker', 
      status: 'On Trip',
      batteryLevel: 55,
      range: 275,
      chargingStation: 'West Hub - DC Fast Charger',
      lastCharged: '2024-01-14 23:30',
      nextMaintenance: '2024-03-05',
      mileage: 18900
    },
  ];

  const [buses, setBuses] = useState(initialEVBuses);
  const [filteredBuses, setFilteredBuses] = useState(initialEVBuses);
  const [showForm, setShowForm] = useState(false);
  const [editingBus, setEditingBus] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('registration');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [busToDelete, setBusToDelete] = useState(null);
  const [formData, setFormData] = useState({
    registration: '',
    model: '',
    capacity: '',
    type: 'electric_citybus',
    status: 'Available',
    batteryLevel: '',
    chargingStation: '',
    nextMaintenance: ''
  });

  // Real-time filtering and sorting
  useEffect(() => {
    let result = buses;

    // Search filter
    if (searchTerm) {
      result = result.filter(bus =>
        bus.registration.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bus.model.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(bus => bus.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'All') {
      result = result.filter(bus => bus.type === typeFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'registration':
          return a.registration.localeCompare(b.registration);
        case 'capacity':
          return b.capacity - a.capacity;
        case 'batteryLevel':
          return b.batteryLevel - a.batteryLevel;
        case 'range':
          return b.range - a.range;
        case 'mileage':
          return b.mileage - a.mileage;
        default:
          return 0;
      }
    });

    setFilteredBuses(result);
    setCurrentPage(1);
  }, [buses, searchTerm, statusFilter, typeFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBuses = filteredBuses.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBuses.length / itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const batteryNum = parseInt(formData.batteryLevel);
    if (batteryNum < 0 || batteryNum > 100) {
      alert('Battery level must be between 0 and 100');
      return;
    }

    const capacityNum = parseInt(formData.capacity);
    if (capacityNum < 10 || capacityNum > 100) {
      alert('Capacity must be between 10 and 100');
      return;
    }

    if (editingBus) {
      // Update existing bus
      setBuses(buses.map(bus =>
        bus.id === editingBus.id
          ? { 
              ...formData, 
              id: editingBus.id,
              batteryLevel: parseInt(formData.batteryLevel),
              capacity: parseInt(formData.capacity),
              range: calculateRange(formData.type, parseInt(formData.batteryLevel)),
              mileage: editingBus.mileage,
              lastCharged: editingBus.lastCharged
            }
          : bus
      ));
      setEditingBus(null);
    } else {
      // Add new bus
      const newId = Math.max(...buses.map(b => b.id)) + 1;
      const selectedType = evBusTypes.find(t => t.value === formData.type);
      const newBus = {
        ...formData,
        id: newId,
        batteryLevel: parseInt(formData.batteryLevel),
        capacity: parseInt(formData.capacity),
        range: calculateRange(formData.type, parseInt(formData.batteryLevel)),
        mileage: Math.floor(Math.random() * 5000) + 1000,
        lastCharged: new Date().toISOString().split('T')[0] + ' 00:00',
        model: selectedType ? selectedType.label.split(' ')[1] || selectedType.label : 'EV Bus'
      };
      setBuses([...buses, newBus]);
    }
    
    setFormData({
      registration: '',
      model: '',
      capacity: '',
      type: 'electric_citybus',
      status: 'Available',
      batteryLevel: '',
      chargingStation: '',
      nextMaintenance: ''
    });
    setShowForm(false);
  };

  const handleEdit = (bus) => {
    setEditingBus(bus);
    setFormData({
      registration: bus.registration,
      model: bus.model,
      capacity: bus.capacity.toString(),
      type: bus.type,
      status: bus.status,
      batteryLevel: bus.batteryLevel.toString(),
      chargingStation: bus.chargingStation,
      nextMaintenance: bus.nextMaintenance
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setBusToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setBuses(buses.filter(bus => bus.id !== busToDelete));
    setShowDeleteModal(false);
    setBusToDelete(null);
  };

  const toggleStatus = (id, newStatus) => {
    setBuses(buses.map(bus =>
      bus.id === id
        ? { ...bus, status: newStatus }
        : bus
    ));
  };

  const calculateRange = (type, batteryLevel) => {
    const busType = evBusTypes.find(t => t.value === type);
    if (!busType) return 0;
    
    const baseRange = parseInt(busType.range);
    return Math.round((batteryLevel / 100) * baseRange);
  };

  const getBatteryColor = (level) => {
    if (level >= 70) return '#10b981'; // Green
    if (level >= 40) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  const getBatteryIcon = (level) => {
    if (level >= 90) return '🔋'; // Full
    if (level >= 60) return '🔋'; // Medium
    if (level >= 30) return '🔋'; // Low
    return '🪫'; // Critical
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return '#10b981';
      case 'On Trip': return '#3b82f6';
      case 'Charging': return '#f59e0b';
      case 'Maintenance': return '#ef4444';
      case 'Scheduled': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getChargingTime = (currentLevel, targetLevel = 100) => {
    const remaining = targetLevel - currentLevel;
    if (remaining <= 0) return 'Charged';
    
    // Assuming DC Fast Charger: ~1% per minute
    const minutes = Math.ceil(remaining);
    if (minutes < 60) return `${minutes}m`;
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setTypeFilter('All');
    setSortBy('registration');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>EV Buses Management</h1>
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
              setEditingBus(null);
              setFormData({
                registration: '',
                model: '',
                capacity: '',
                type: 'electric_citybus',
                status: 'Available',
                batteryLevel: '',
                chargingStation: '',
                nextMaintenance: ''
              });
              setShowForm(true);
            }}
          >
            <span style={{ marginRight: '5px' }}>⚡</span>
            Add New EV Bus
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Search Buses</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by registration or model..."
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
              <option value="Available">Available</option>
              <option value="On Trip">On Trip</option>
              <option value="Charging">Charging</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Scheduled">Scheduled</option>
            </select>
          </div>

          <div className="form-group">
            <label>Type Filter</label>
            <select
              className="form-control"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Types</option>
              {evBusTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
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
              <option value="registration">Registration</option>
              <option value="capacity">Capacity (High-Low)</option>
              <option value="batteryLevel">Battery Level (High-Low)</option>
              <option value="range">Range (High-Low)</option>
              <option value="mileage">Mileage (High-Low)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredBuses.length} of {buses.length} EV buses
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {typeFilter !== 'All' && ` • Type: ${evBusTypes.find(t => t.value === typeFilter)?.label}`}
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>
            {editingBus ? 'Edit EV Bus' : 'Add New EV Bus'}
            <span style={{ fontSize: '14px', color: '#10b981', marginLeft: '10px' }}>
              ⚡ Electric Vehicle
            </span>
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {/* Registration */}
              <div className="form-group">
                <label>Registration Number *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.registration}
                  onChange={(e) => setFormData({...formData, registration: e.target.value})}
                  placeholder="EV-001"
                  required
                  pattern="EV-\d{3}"
                  title="Format: EV-001"
                />
                <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                  Format: EV-001
                </small>
              </div>
              
              {/* Model */}
              <div className="form-group">
                <label>Model</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.model}
                  onChange={(e) => setFormData({...formData, model: e.target.value})}
                  placeholder="BYD K9M"
                />
              </div>
              
              {/* Capacity */}
              <div className="form-group">
                <label>Passenger Capacity *</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.capacity}
                  onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  placeholder="50"
                  required
                  min="10"
                  max="100"
                />
                <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                  10-100 passengers
                </small>
              </div>
              
              {/* EV Bus Type */}
              <div className="form-group">
                <label>EV Bus Type *</label>
                <select
                  className="form-control"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  required
                >
                  {evBusTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label} ({type.battery}, {type.range})
                    </option>
                  ))}
                </select>
                {formData.type && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    {evBusTypes.find(t => t.value === formData.type)?.battery} battery • {evBusTypes.find(t => t.value === formData.type)?.range} range • {evBusTypes.find(t => t.value === formData.type)?.charging} charging
                  </small>
                )}
              </div>
              
              {/* Battery Level */}
              <div className="form-group">
                <label>Battery Level (%) *</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.batteryLevel || 0}
                    onChange={(e) => setFormData({...formData, batteryLevel: e.target.value})}
                    style={{ flex: 1 }}
                  />
                  <span style={{ 
                    width: '60px',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    color: getBatteryColor(parseInt(formData.batteryLevel) || 0)
                  }}>
                    {formData.batteryLevel || 0}%
                  </span>
                </div>
                <input
                  type="number"
                  className="form-control"
                  value={formData.batteryLevel}
                  onChange={(e) => setFormData({...formData, batteryLevel: e.target.value})}
                  placeholder="85"
                  required
                  min="0"
                  max="100"
                  style={{ marginTop: '5px' }}
                />
              </div>
              
              {/* Charging Station */}
              <div className="form-group">
                <label>Charging Station</label>
                <select
                  className="form-control"
                  value={formData.chargingStation}
                  onChange={(e) => setFormData({...formData, chargingStation: e.target.value})}
                >
                  <option value="">Select Charging Station</option>
                  {chargingStations.map(station => (
                    <option key={station} value={station}>{station}</option>
                  ))}
                </select>
              </div>
              
              {/* Next Maintenance */}
              <div className="form-group">
                <label>Next Maintenance Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.nextMaintenance}
                  onChange={(e) => setFormData({...formData, nextMaintenance: e.target.value})}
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
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="Charging">Charging</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Scheduled">Scheduled</option>
                </select>
              </div>
            </div>
            
            {/* Battery Preview */}
            {formData.batteryLevel && (
              <div className="card" style={{ 
                marginTop: '20px', 
                backgroundColor: '#f0fdf4',
                border: '1px solid #bbf7d0'
              }}>
                <h4 style={{ color: '#15803d', marginBottom: '10px' }}>Battery Status Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div>
                    <strong>Level:</strong> {formData.batteryLevel}%
                    <div style={{
                      height: '10px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '5px',
                      marginTop: '5px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${formData.batteryLevel}%`,
                        backgroundColor: getBatteryColor(parseInt(formData.batteryLevel)),
                        borderRadius: '5px'
                      }}></div>
                    </div>
                  </div>
                  <div>
                    <strong>Charging Time:</strong> {getChargingTime(parseInt(formData.batteryLevel))}
                  </div>
                  {formData.type && (
                    <div>
                      <strong>Estimated Range:</strong> {calculateRange(formData.type, parseInt(formData.batteryLevel))}km
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-primary">
                {editingBus ? 'Update EV Bus' : 'Add EV Bus'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingBus(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* EV Buses Table */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Registration</th>
              <th>Model</th>
              <th>Capacity</th>
              <th>Type</th>
              <th>Battery</th>
              <th>Range</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentBuses.length > 0 ? (
              currentBuses.map((bus) => {
                const busType = evBusTypes.find(t => t.value === bus.type);
                return (
                  <tr key={bus.id} style={{ transition: 'background-color 0.3s' }}>
                    <td>
                      <div>
                        <strong style={{ color: '#059669' }}>{bus.registration}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          ID: {bus.id} • Mileage: {bus.mileage.toLocaleString()}km
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong>{bus.model}</strong>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {busType?.label || bus.type}
                      </div>
                    </td>
                    <td>
                      <span style={{ fontWeight: 'bold' }}>{bus.capacity}</span>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        seats
                      </div>
                    </td>
                    <td>
                      <span>{busType?.label.split(' ')[0] || 'EV'}</span>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {busType?.battery}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span>{getBatteryIcon(bus.batteryLevel)}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ 
                              fontWeight: 'bold', 
                              color: getBatteryColor(bus.batteryLevel) 
                            }}>
                              {bus.batteryLevel}%
                            </span>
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
                              width: `${bus.batteryLevel}%`,
                              backgroundColor: getBatteryColor(bus.batteryLevel),
                              borderRadius: '4px'
                            }}></div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>
                        {bus.range}km
                      </span>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {bus.status === 'Charging' ? `Charging: ${getChargingTime(bus.batteryLevel)}` : `Last: ${bus.lastCharged}`}
                      </div>
                    </td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ 
                          backgroundColor: getStatusColor(bus.status),
                          color: 'white',
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          const nextStatus = bus.status === 'Available' ? 'On Trip' : 
                                           bus.status === 'On Trip' ? 'Charging' :
                                           bus.status === 'Charging' ? 'Available' : 'Available';
                          toggleStatus(bus.id, nextStatus);
                        }}
                      >
                        {bus.status}
                      </span>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
                        {bus.chargingStation}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleEdit(bus)}
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleDelete(bus.id)}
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
                          Charging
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
                    ⚡ No EV buses found. {searchTerm && `Try a different search term.`}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredBuses.length > 0 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <div style={{ color: '#6b7280' }}>
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredBuses.length)} of {filteredBuses.length} EV buses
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

      {/* EV Bus Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h4>Total EV Buses</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {buses.length}
          </p>
        </div>
        <div className="card">
          <h4>Average Battery</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: getBatteryColor(Math.round(buses.reduce((sum, b) => sum + b.batteryLevel, 0) / buses.length)) }}>
            {Math.round(buses.reduce((sum, b) => sum + b.batteryLevel, 0) / buses.length)}%
          </p>
        </div>
        <div className="card">
          <h4>Total Capacity</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {buses.reduce((sum, bus) => sum + bus.capacity, 0).toLocaleString()} seats
          </p>
        </div>
        <div className="card">
          <h4>Available for Trip</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            {buses.filter(b => b.status === 'Available').length}
          </p>
        </div>
      </div>

      {/* Charging Status */}
      <div className="card" style={{ marginTop: '20px' }}>
        <h3>Charging Station Status</h3>
        <div style={{ marginTop: '15px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
            {chargingStations.map(station => {
              const stationBuses = buses.filter(bus => bus.chargingStation === station);
              const chargingBuses = stationBuses.filter(bus => bus.status === 'Charging');
              return (
                <div key={station} style={{ 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '6px', 
                  padding: '15px',
                  backgroundColor: chargingBuses.length > 0 ? '#f0fdf4' : '#f9fafb'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ marginBottom: '5px' }}>{station}</h4>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {chargingBuses.length} charging • {stationBuses.length} total
                      </div>
                    </div>
                    <span style={{ 
                      fontSize: '24px',
                      color: chargingBuses.length > 0 ? '#10b981' : '#6b7280'
                    }}>
                      ⚡
                    </span>
                  </div>
                  {chargingBuses.length > 0 && (
                    <div style={{ marginTop: '10px' }}>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                        Currently Charging:
                      </div>
                      {chargingBuses.map(bus => (
                        <div key={bus.id} style={{ 
                          fontSize: '12px',
                          padding: '3px 6px',
                          backgroundColor: '#dcfce7',
                          borderRadius: '4px',
                          marginBottom: '2px'
                        }}>
                          {bus.registration} • {bus.batteryLevel}% ({getChargingTime(bus.batteryLevel)} remaining)
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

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
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '400px' }}>
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete EV bus #{busToDelete}? This action cannot be undone.</p>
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
                  setBusToDelete(null);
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

export default Buses;