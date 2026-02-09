import { useState, useEffect } from 'react';

const Drivers = () => {
  // Driver types with specialties
  const driverTypes = [
    { value: 'electric_bus', label: 'EV Bus Specialist', description: 'Trained on electric vehicle operations and charging protocols' },
    { value: 'long_route', label: 'Long Route Expert', description: 'Experienced with intercity and overnight journeys' },
    { value: 'city_bus', label: 'City Transit Expert', description: 'Specialized in urban routes and traffic management' },
    { value: 'tourist', label: 'Tourist Coach Specialist', description: 'Trained in passenger interaction and tourism routes' },
    { value: 'minibus', label: 'Minibus Specialist', description: 'Expert in smaller vehicle operations' },
    { value: 'double_decker', label: 'Double Decker Specialist', description: 'Certified for double-decker bus operations' }
  ];

  // Initial drivers data with enhanced information
  const initialDrivers = [
    { 
      id: 1, 
      name: 'Robert Chen', 
      license: 'DL-2023-001', 
      phone: '(415) 555-0101', 
      email: 'robert.chen@transit.com',
      type: 'electric_bus',
      status: 'Available',
      experience: '8 years',
      rating: 4.8,
      assignedVehicle: 'EV-001',
      nextShift: '2024-01-15 08:00',
      lastTrip: '2024-01-14 18:30',
      totalTrips: 245,
      licenseExpiry: '2025-06-30',
      medicalExpiry: '2024-09-15'
    },
    { 
      id: 2, 
      name: 'Maria Garcia', 
      license: 'DL-2023-002', 
      phone: '(415) 555-0102', 
      email: 'maria.garcia@transit.com',
      type: 'long_route',
      status: 'On Duty',
      experience: '12 years',
      rating: 4.9,
      assignedVehicle: 'EV-002',
      nextShift: 'Currently Active',
      lastTrip: '2024-01-15 07:00',
      totalTrips: 380,
      licenseExpiry: '2026-03-15',
      medicalExpiry: '2024-07-20'
    },
    { 
      id: 3, 
      name: 'James Wilson', 
      license: 'DL-2023-003', 
      phone: '(415) 555-0103', 
      email: 'james.wilson@transit.com',
      type: 'city_bus',
      status: 'On Leave',
      experience: '5 years',
      rating: 4.5,
      assignedVehicle: '-',
      nextShift: '2024-01-18 10:00',
      lastTrip: '2024-01-12 16:00',
      totalTrips: 180,
      licenseExpiry: '2024-12-31',
      medicalExpiry: '2024-06-10'
    },
    { 
      id: 4, 
      name: 'Sarah Johnson', 
      license: 'DL-2023-004', 
      phone: '(415) 555-0104', 
      email: 'sarah.johnson@transit.com',
      type: 'tourist',
      status: 'Available',
      experience: '7 years',
      rating: 4.7,
      assignedVehicle: 'EV-005',
      nextShift: '2024-01-15 12:00',
      lastTrip: '2024-01-14 20:00',
      totalTrips: 210,
      licenseExpiry: '2025-09-30',
      medicalExpiry: '2024-08-25'
    },
    { 
      id: 5, 
      name: 'Michael Brown', 
      license: 'DL-2023-005', 
      phone: '(415) 555-0105', 
      email: 'michael.brown@transit.com',
      type: 'electric_bus',
      status: 'Training',
      experience: '3 years',
      rating: 4.3,
      assignedVehicle: '-',
      nextShift: '2024-01-16 09:00',
      lastTrip: '2024-01-13 17:00',
      totalTrips: 95,
      licenseExpiry: '2024-11-30',
      medicalExpiry: '2024-05-15'
    },
    { 
      id: 6, 
      name: 'Lisa Martinez', 
      license: 'DL-2023-006', 
      phone: '(415) 555-0106', 
      email: 'lisa.martinez@transit.com',
      type: 'double_decker',
      status: 'On Duty',
      experience: '10 years',
      rating: 4.8,
      assignedVehicle: 'EV-006',
      nextShift: 'Currently Active',
      lastTrip: '2024-01-15 06:30',
      totalTrips: 315,
      licenseExpiry: '2025-08-20',
      medicalExpiry: '2024-10-30'
    },
  ];

  const [drivers, setDrivers] = useState(initialDrivers);
  const [filteredDrivers, setFilteredDrivers] = useState(initialDrivers);
  const [showForm, setShowForm] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [driverToDelete, setDriverToDelete] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    license: '',
    phone: '',
    email: '',
    type: 'electric_bus',
    status: 'Available',
    experience: '',
    licenseExpiry: '',
    medicalExpiry: ''
  });

  // Real-time filtering and sorting
  useEffect(() => {
    let result = drivers;

    // Search filter
    if (searchTerm) {
      result = result.filter(driver =>
        driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.license.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(driver => driver.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'All') {
      result = result.filter(driver => driver.type === typeFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'experience':
          return parseInt(b.experience) - parseInt(a.experience);
        case 'rating':
          return b.rating - a.rating;
        case 'totalTrips':
          return b.totalTrips - a.totalTrips;
        case 'licenseExpiry':
          return new Date(a.licenseExpiry) - new Date(b.licenseExpiry);
        default:
          return 0;
      }
    });

    setFilteredDrivers(result);
    setCurrentPage(1);
  }, [drivers, searchTerm, statusFilter, typeFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDrivers = filteredDrivers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredDrivers.length / itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.license || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    const licenseRegex = /^DL-\d{4}-\d{3}$/;
    if (!licenseRegex.test(formData.license)) {
      alert('License must be in format: DL-YYYY-XXX (e.g., DL-2024-001)');
      return;
    }

    const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
    if (!phoneRegex.test(formData.phone)) {
      alert('Phone must be in format: (XXX) XXX-XXXX');
      return;
    }

    if (editingDriver) {
      // Update existing driver
      setDrivers(drivers.map(driver =>
        driver.id === editingDriver.id
          ? { 
              ...formData, 
              id: editingDriver.id,
              rating: editingDriver.rating,
              totalTrips: editingDriver.totalTrips,
              assignedVehicle: editingDriver.assignedVehicle,
              lastTrip: editingDriver.lastTrip,
              nextShift: editingDriver.nextShift
            }
          : driver
      ));
      setEditingDriver(null);
    } else {
      // Add new driver
      const newId = Math.max(...drivers.map(d => d.id)) + 1;
      const newDriver = {
        ...formData,
        id: newId,
        rating: 4.0 + Math.random() * 1.0, // Random rating between 4.0-5.0
        totalTrips: Math.floor(Math.random() * 50),
        assignedVehicle: '-',
        lastTrip: new Date().toISOString().split('T')[0] + ' 00:00',
        nextShift: '2024-01-16 08:00'
      };
      setDrivers([...drivers, newDriver]);
    }
    
    setFormData({
      name: '',
      license: '',
      phone: '',
      email: '',
      type: 'electric_bus',
      status: 'Available',
      experience: '',
      licenseExpiry: '',
      medicalExpiry: ''
    });
    setShowForm(false);
  };

  const handleEdit = (driver) => {
    setEditingDriver(driver);
    setFormData({
      name: driver.name,
      license: driver.license,
      phone: driver.phone,
      email: driver.email,
      type: driver.type,
      status: driver.status,
      experience: driver.experience,
      licenseExpiry: driver.licenseExpiry,
      medicalExpiry: driver.medicalExpiry
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDriverToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setDrivers(drivers.filter(driver => driver.id !== driverToDelete));
    setShowDeleteModal(false);
    setDriverToDelete(null);
  };

  const toggleStatus = (id, newStatus) => {
    setDrivers(drivers.map(driver =>
      driver.id === id
        ? { ...driver, status: newStatus }
        : driver
    ));
  };

  const viewDetails = (driver) => {
    setSelectedDriver(driver);
    setShowDetailModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return '#10b981';
      case 'On Duty': return '#3b82f6';
      case 'On Leave': return '#ef4444';
      case 'Training': return '#f59e0b';
      case 'Sick Leave': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Available': return '✅';
      case 'On Duty': return '🚌';
      case 'On Leave': return '🏖️';
      case 'Training': return '📚';
      case 'Sick Leave': return '🤒';
      default: return '⏸️';
    }
  };

  const getExperienceColor = (experience) => {
    const years = parseInt(experience);
    if (years >= 10) return '#059669';
    if (years >= 5) return '#3b82f6';
    if (years >= 3) return '#f59e0b';
    return '#6b7280';
  };

  const getRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return (
      <span style={{ color: '#f59e0b' }}>
        {'★'.repeat(fullStars)}
        {halfStar && '½'}
        {'☆'.repeat(emptyStars)}
        <span style={{ color: '#6b7280', fontSize: '12px', marginLeft: '5px' }}>
          {rating.toFixed(1)}
        </span>
      </span>
    );
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setTypeFilter('All');
    setSortBy('name');
  };

  const checkLicenseExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { status: 'expired', days: Math.abs(diffDays) };
    if (diffDays <= 30) return { status: 'warning', days: diffDays };
    if (diffDays <= 90) return { status: 'info', days: diffDays };
    return { status: 'valid', days: diffDays };
  };

  const assignVehicle = (driverId) => {
    const availableVehicles = ['EV-001', 'EV-002', 'EV-003', 'EV-004', 'EV-005', 'EV-006'];
    const randomVehicle = availableVehicles[Math.floor(Math.random() * availableVehicles.length)];
    
    setDrivers(drivers.map(driver =>
      driver.id === driverId
        ? { ...driver, assignedVehicle: randomVehicle, status: 'Available' }
        : driver
    ));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Drivers Management</h1>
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
              setEditingDriver(null);
              setFormData({
                name: '',
                license: '',
                phone: '',
                email: '',
                type: 'electric_bus',
                status: 'Available',
                experience: '',
                licenseExpiry: '',
                medicalExpiry: ''
              });
              setShowForm(true);
            }}
          >
            <span style={{ marginRight: '5px' }}>👤</span>
            Add New Driver
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Search Drivers</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name, license, or email..."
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
              <option value="On Duty">On Duty</option>
              <option value="On Leave">On Leave</option>
              <option value="Training">Training</option>
              <option value="Sick Leave">Sick Leave</option>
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
              {driverTypes.map(type => (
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
              <option value="name">Name (A-Z)</option>
              <option value="experience">Experience (High-Low)</option>
              <option value="rating">Rating (High-Low)</option>
              <option value="totalTrips">Total Trips (High-Low)</option>
              <option value="licenseExpiry">License Expiry (Soonest)</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredDrivers.length} of {drivers.length} drivers
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
          {typeFilter !== 'All' && ` • Type: ${driverTypes.find(t => t.value === typeFilter)?.label}`}
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>
            {editingDriver ? 'Edit Driver' : 'Add New Driver'}
            {editingDriver && (
              <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '10px' }}>
                Editing: {editingDriver.name}
              </span>
            )}
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {/* Name */}
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="John Smith"
                  required
                />
              </div>
              
              {/* License Number */}
              <div className="form-group">
                <label>License Number *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.license}
                  onChange={(e) => setFormData({...formData, license: e.target.value})}
                  placeholder="DL-2024-001"
                  required
                  pattern="DL-\d{4}-\d{3}"
                  title="Format: DL-YYYY-XXX"
                />
                <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                  Format: DL-YYYY-XXX (e.g., DL-2024-001)
                </small>
              </div>
              
              {/* Phone */}
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  className="form-control"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="(415) 555-0101"
                  required
                  pattern="\(\d{3}\) \d{3}-\d{4}"
                  title="Format: (XXX) XXX-XXXX"
                />
                <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                  Format: (XXX) XXX-XXXX
                </small>
              </div>
              
              {/* Email */}
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="driver@transit.com"
                />
              </div>
              
              {/* Driver Type */}
              <div className="form-group">
                <label>Driver Type *</label>
                <select
                  className="form-control"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  required
                >
                  {driverTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {formData.type && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    {driverTypes.find(t => t.value === formData.type)?.description}
                  </small>
                )}
              </div>
              
              {/* Experience */}
              <div className="form-group">
                <label>Experience (Years) *</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  placeholder="5"
                  required
                  min="0"
                  max="50"
                />
                <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                  Years of driving experience
                </small>
              </div>
              
              {/* License Expiry */}
              <div className="form-group">
                <label>License Expiry Date *</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.licenseExpiry}
                  onChange={(e) => setFormData({...formData, licenseExpiry: e.target.value})}
                  required
                />
                {formData.licenseExpiry && (
                  <small style={{ 
                    color: checkLicenseExpiry(formData.licenseExpiry).status === 'expired' ? '#ef4444' : 
                           checkLicenseExpiry(formData.licenseExpiry).status === 'warning' ? '#f59e0b' : '#10b981',
                    marginTop: '5px', 
                    display: 'block' 
                  }}>
                    {checkLicenseExpiry(formData.licenseExpiry).status === 'expired' ? 
                      `Expired ${checkLicenseExpiry(formData.licenseExpiry).days} days ago` :
                      `Valid for ${checkLicenseExpiry(formData.licenseExpiry).days} days`}
                  </small>
                )}
              </div>
              
              {/* Medical Expiry */}
              <div className="form-group">
                <label>Medical Checkup Expiry</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.medicalExpiry}
                  onChange={(e) => setFormData({...formData, medicalExpiry: e.target.value})}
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
                  <option value="On Duty">On Duty</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Training">Training</option>
                  <option value="Sick Leave">Sick Leave</option>
                </select>
              </div>
            </div>
            
            {/* Form Preview */}
            {formData.name && formData.license && (
              <div className="card" style={{ 
                marginTop: '20px', 
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd'
              }}>
                <h4 style={{ color: '#0369a1', marginBottom: '10px' }}>Driver Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div>
                    <strong>Name:</strong> {formData.name}
                  </div>
                  <div>
                    <strong>License:</strong> {formData.license}
                  </div>
                  <div>
                    <strong>Type:</strong> {driverTypes.find(t => t.value === formData.type)?.label}
                  </div>
                  <div>
                    <strong>Status:</strong> 
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      backgroundColor: getStatusColor(formData.status),
                      color: 'white',
                      borderRadius: '12px',
                      fontSize: '12px',
                      marginLeft: '5px'
                    }}>
                      {formData.status}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-primary">
                {editingDriver ? 'Update Driver' : 'Add Driver'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingDriver(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Drivers Table */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Driver</th>
              <th>License</th>
              <th>Type</th>
              <th>Experience</th>
              <th>Rating</th>
              <th>Assigned Vehicle</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentDrivers.length > 0 ? (
              currentDrivers.map((driver) => {
                const licenseStatus = checkLicenseExpiry(driver.licenseExpiry);
                const driverType = driverTypes.find(t => t.value === driver.type);
                
                return (
                  <tr key={driver.id} style={{ 
                    transition: 'background-color 0.3s',
                    backgroundColor: licenseStatus.status === 'expired' ? '#fef2f2' : 'inherit'
                  }}>
                    <td>
                      <div>
                        <strong>{driver.name}</strong>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {driver.email} • {driver.phone}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <span>{driver.license}</span>
                        <div style={{ fontSize: '12px', color: licenseStatus.status === 'expired' ? '#ef4444' : 
                                   licenseStatus.status === 'warning' ? '#f59e0b' : '#10b981' }}>
                          {licenseStatus.status === 'expired' ? 
                            `Expired ${licenseStatus.days} days ago` :
                            `Expires in ${licenseStatus.days} days`}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span>{driverType?.label || driver.type}</span>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {driver.totalTrips} trips
                      </div>
                    </td>
                    <td>
                      <span style={{ 
                        fontWeight: 'bold', 
                        color: getExperienceColor(driver.experience) 
                      }}>
                        {driver.experience}
                      </span>
                    </td>
                    <td>
                      {getRatingStars(driver.rating)}
                    </td>
                    <td>
                      <div>
                        {driver.assignedVehicle === '-' ? (
                          <button
                            className="btn btn-secondary"
                            onClick={() => assignVehicle(driver.id)}
                            style={{ fontSize: '12px', padding: '2px 6px' }}
                          >
                            Assign Vehicle
                          </button>
                        ) : (
                          <span style={{ fontWeight: 'bold', color: '#059669' }}>
                            {driver.assignedVehicle}
                          </span>
                        )}
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          Next: {driver.nextShift}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span>{getStatusIcon(driver.status)}</span>
                        <button
                          className="status-badge"
                          style={{ 
                            backgroundColor: getStatusColor(driver.status),
                            color: 'white',
                            cursor: 'pointer',
                            border: 'none',
                            fontSize: '12px',
                            padding: '4px 8px',
                            borderRadius: '12px'
                          }}
                          onClick={() => {
                            const statuses = ['Available', 'On Duty', 'On Leave', 'Training', 'Sick Leave'];
                            const currentIndex = statuses.indexOf(driver.status);
                            const nextStatus = statuses[(currentIndex + 1) % statuses.length];
                            toggleStatus(driver.id, nextStatus);
                          }}
                        >
                          {driver.status}
                        </button>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleEdit(driver)}
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => viewDetails(driver)}
                          style={{ fontSize: '12px', padding: '4px 8px' }}
                        >
                          Details
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleDelete(driver.id)}
                          style={{ 
                            fontSize: '12px', 
                            padding: '4px 8px',
                            backgroundColor: '#ef4444',
                            color: 'white'
                          }}
                        >
                          Delete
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
                    No drivers found. {searchTerm && `Try a different search term.`}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredDrivers.length > 0 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <div style={{ color: '#6b7280' }}>
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredDrivers.length)} of {filteredDrivers.length} drivers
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

      {/* Driver Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h4>Total Drivers</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {drivers.length}
          </p>
        </div>
        <div className="card">
          <h4>Available Now</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            {drivers.filter(d => d.status === 'Available').length}
          </p>
        </div>
        <div className="card">
          <h4>Avg. Rating</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
            {(drivers.reduce((sum, d) => sum + d.rating, 0) / drivers.length).toFixed(1)}
          </p>
        </div>
        <div className="card">
          <h4>Expiring Licenses</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444' }}>
            {drivers.filter(d => checkLicenseExpiry(d.licenseExpiry).status === 'expired' || 
                                 checkLicenseExpiry(d.licenseExpiry).status === 'warning').length}
          </p>
        </div>
      </div>

      {/* Driver Details Modal */}
      {showDetailModal && selectedDriver && (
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
          <div className="card" style={{ width: '600px', maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Driver Details</h3>
              <button
                className="btn btn-secondary"
                onClick={() => setShowDetailModal(false)}
                style={{ padding: '5px 10px' }}
              >
                ✕
              </button>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ color: '#3b82f6' }}>{selectedDriver.name}</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <span style={{ 
                  padding: '4px 12px', 
                  backgroundColor: getStatusColor(selectedDriver.status),
                  color: 'white',
                  borderRadius: '12px',
                  fontSize: '14px'
                }}>
                  {getStatusIcon(selectedDriver.status)} {selectedDriver.status}
                </span>
                {getRatingStars(selectedDriver.rating)}
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <h5>Contact Information</h5>
                <p><strong>Email:</strong> {selectedDriver.email}</p>
                <p><strong>Phone:</strong> {selectedDriver.phone}</p>
                <p><strong>License:</strong> {selectedDriver.license}</p>
              </div>
              
              <div>
                <h5>Professional Details</h5>
                <p><strong>Type:</strong> {driverTypes.find(t => t.value === selectedDriver.type)?.label}</p>
                <p><strong>Experience:</strong> {selectedDriver.experience} years</p>
                <p><strong>Total Trips:</strong> {selectedDriver.totalTrips}</p>
              </div>
              
              <div>
                <h5>Schedule</h5>
                <p><strong>Assigned Vehicle:</strong> {selectedDriver.assignedVehicle}</p>
                <p><strong>Next Shift:</strong> {selectedDriver.nextShift}</p>
                <p><strong>Last Trip:</strong> {selectedDriver.lastTrip}</p>
              </div>
              
              <div>
                <h5>Document Status</h5>
                <p>
                  <strong>License Expiry:</strong> {selectedDriver.licenseExpiry}
                  <span style={{ 
                    color: checkLicenseExpiry(selectedDriver.licenseExpiry).status === 'expired' ? '#ef4444' : 
                           checkLicenseExpiry(selectedDriver.licenseExpiry).status === 'warning' ? '#f59e0b' : '#10b981',
                    marginLeft: '10px',
                    fontSize: '12px'
                  }}>
                    ({checkLicenseExpiry(selectedDriver.licenseExpiry).status === 'expired' ? 
                      `Expired ${checkLicenseExpiry(selectedDriver.licenseExpiry).days} days ago` :
                      `${checkLicenseExpiry(selectedDriver.licenseExpiry).days} days remaining`})
                  </span>
                </p>
                <p><strong>Medical Expiry:</strong> {selectedDriver.medicalExpiry}</p>
              </div>
            </div>
            
            <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '20px' }}>
              <h5>Recent Activity</h5>
              <div style={{ backgroundColor: '#f9fafb', padding: '15px', borderRadius: '6px' }}>
                <p><strong>Currently:</strong> {selectedDriver.status === 'On Duty' ? 'Driving route #45' : 
                                               selectedDriver.status === 'Available' ? 'Ready for assignment' :
                                               selectedDriver.status === 'Training' ? 'Completing EV training module' :
                                               'On break'}</p>
                <p><strong>Performance:</strong> Excellent safety record, 98% on-time performance</p>
                <p><strong>Certifications:</strong> EV Operation, Defensive Driving, First Aid</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  handleEdit(selectedDriver);
                  setShowDetailModal(false);
                }}
              >
                Edit Driver
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowDetailModal(false)}
              >
                Close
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
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete driver #{driverToDelete}? This action cannot be undone.</p>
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
                  setDriverToDelete(null);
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

export default Drivers;