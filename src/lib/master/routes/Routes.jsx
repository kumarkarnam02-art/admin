import { useState, useEffect } from 'react';

const RoutesPage = () => {
  // Initial routes data with real city names
  const initialRoutes = [
    { id: 1, from: 'New York', to: 'Boston', distance: '340km', fare: '$45', stops: 4, status: 'Active', createdAt: '2024-01-10', passengers: 320 },
    { id: 2, from: 'Los Angeles', to: 'San Francisco', distance: '560km', fare: '$65', stops: 6, status: 'Active', createdAt: '2024-01-12', passengers: 280 },
    { id: 3, from: 'Chicago', to: 'Detroit', distance: '280km', fare: '$35', stops: 3, status: 'Inactive', createdAt: '2024-01-05', passengers: 180 },
    { id: 4, from: 'Miami', to: 'Orlando', distance: '320km', fare: '$40', stops: 5, status: 'Active', createdAt: '2024-01-15', passengers: 250 },
    { id: 5, from: 'Seattle', to: 'Portland', distance: '280km', fare: '$38', stops: 4, status: 'Active', createdAt: '2024-01-14', passengers: 190 },
    { id: 6, from: 'Dallas', to: 'Houston', distance: '380km', fare: '$50', stops: 5, status: 'Active', createdAt: '2024-01-03', passengers: 220 },
    { id: 7, from: 'Denver', to: 'Colorado Springs', distance: '120km', fare: '$25', stops: 2, status: 'Active', createdAt: '2024-01-16', passengers: 150 },
    { id: 8, from: 'Atlanta', to: 'Charlotte', distance: '400km', fare: '$55', stops: 6, status: 'Inactive', createdAt: '2024-01-11', passengers: 170 },
    { id: 9, from: 'Phoenix', to: 'Tucson', distance: '190km', fare: '$32', stops: 3, status: 'Active', createdAt: '2024-01-08', passengers: 140 },
    { id: 10, from: 'Philadelphia', to: 'Washington DC', distance: '220km', fare: '$38', stops: 4, status: 'Active', createdAt: '2024-01-13', passengers: 210 },
  ];

  // List of major US cities for dropdown
  const cities = [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 
    'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 
    'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 
    'Seattle', 'Denver', 'Washington DC', 'Boston', 'El Paso', 'Nashville', 
    'Detroit', 'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville', 
    'Baltimore', 'Milwaukee', 'Albuquerque', 'Tucson', 'Fresno', 'Sacramento', 
    'Kansas City', 'Long Beach', 'Mesa', 'Atlanta', 'Colorado Springs', 'Raleigh', 
    'Miami', 'Virginia Beach', 'Omaha', 'Oakland', 'Minneapolis', 'Tulsa', 
    'Arlington', 'New Orleans', 'Wichita', 'Cleveland', 'Tampa', 'Bakersfield', 
    'Aurora', 'Honolulu', 'Anaheim', 'Santa Ana', 'Corpus Christi', 'Riverside', 
    'St. Louis', 'Lexington', 'Stockton', 'Pittsburgh', 'Saint Paul', 'Cincinnati', 
    'Anchorage', 'Greensboro', 'Plano', 'Newark', 'Lincoln', 'Orlando', 
    'Irvine', 'Toledo', 'Jersey City', 'Chula Vista', 'Durham', 'Fort Wayne', 
    'St. Petersburg', 'Laredo', 'Buffalo', 'Madison', 'Lubbock', 'Chandler', 
    'Scottsdale', 'Glendale', 'Reno', 'Norfolk', 'Winston–Salem', 'North Las Vegas', 
    'Gilbert', 'Chesapeake', 'Garland', 'Irving', 'Hialeah', 'Fremont', 'Boise'
  ];

  const [routes, setRoutes] = useState(initialRoutes);
  const [filteredRoutes, setFilteredRoutes] = useState(initialRoutes);
  const [showForm, setShowForm] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('from');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [routeToDelete, setRouteToDelete] = useState(null);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    distance: '',
    fare: '',
    stops: '',
    status: 'Active'
  });

  // Real-time filtering and sorting
  useEffect(() => {
    let result = routes;

    // Search filter
    if (searchTerm) {
      result = result.filter(route =>
        route.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
        route.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
        route.distance.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(route => route.status === statusFilter);
    }

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'from':
          return a.from.localeCompare(b.from);
        case 'to':
          return a.to.localeCompare(b.to);
        case 'distance':
          return parseFloat(a.distance) - parseFloat(b.distance);
        case 'fare':
          return parseFloat(a.fare.replace('$', '')) - parseFloat(b.fare.replace('$', ''));
        case 'stops':
          return a.stops - b.stops;
        case 'passengers':
          return b.passengers - a.passengers;
        default:
          return 0;
      }
    });

    setFilteredRoutes(result);
    setCurrentPage(1); // Reset to first page on filter/sort change
  }, [routes, searchTerm, statusFilter, sortBy]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRoutes = filteredRoutes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRoutes.length / itemsPerPage);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate that From and To cities are different
    if (formData.from === formData.to) {
      alert('From and To cities must be different');
      return;
    }

    // Validate distance
    const distanceNum = parseFloat(formData.distance);
    if (isNaN(distanceNum) || distanceNum <= 0) {
      alert('Please enter a valid distance');
      return;
    }

    // Validate fare
    const fareNum = parseFloat(formData.fare.replace('$', ''));
    if (isNaN(fareNum) || fareNum <= 0) {
      alert('Please enter a valid fare');
      return;
    }

    // Validate stops
    const stopsNum = parseInt(formData.stops);
    if (isNaN(stopsNum) || stopsNum < 0) {
      alert('Please enter a valid number of stops');
      return;
    }

    if (editingRoute) {
      // Update existing route
      setRoutes(routes.map(route =>
        route.id === editingRoute.id
          ? { 
              ...formData, 
              id: editingRoute.id, 
              passengers: editingRoute.passengers, 
              createdAt: editingRoute.createdAt,
              distance: formData.distance + 'km',
              fare: formData.fare.includes('$') ? formData.fare : `$${formData.fare}`
            }
          : route
      ));
      setEditingRoute(null);
    } else {
      // Add new route
      const newId = Math.max(...routes.map(r => r.id)) + 1;
      const newRoute = {
        ...formData,
        id: newId,
        distance: formData.distance + 'km',
        fare: formData.fare.includes('$') ? formData.fare : `$${formData.fare}`,
        createdAt: new Date().toISOString().split('T')[0],
        passengers: Math.floor(Math.random() * 300) + 50 // Random passenger count for demo
      };
      setRoutes([...routes, newRoute]);
    }
    
    setFormData({ from: '', to: '', distance: '', fare: '', stops: '', status: 'Active' });
    setShowForm(false);
  };

  const handleEdit = (route) => {
    setEditingRoute(route);
    setFormData({
      from: route.from,
      to: route.to,
      distance: route.distance.replace('km', ''),
      fare: route.fare.replace('$', ''),
      stops: route.stops.toString(),
      status: route.status
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setRouteToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setRoutes(routes.filter(route => route.id !== routeToDelete));
    setShowDeleteModal(false);
    setRouteToDelete(null);
  };

  const toggleStatus = (id) => {
    setRoutes(routes.map(route =>
      route.id === id
        ? { ...route, status: route.status === 'Active' ? 'Inactive' : 'Active' }
        : route
    ));
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const handleSortChange = (field) => {
    setSortBy(field);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setSortBy('from');
  };

  // Calculate journey duration based on distance
  const calculateDuration = (distance) => {
    const distanceNum = parseFloat(distance);
    if (isNaN(distanceNum)) return 'N/A';
    
    // Assume average speed of 80km/h
    const hours = distanceNum / 80;
    const hoursInt = Math.floor(hours);
    const minutes = Math.round((hours - hoursInt) * 60);
    
    if (hoursInt === 0) return `${minutes}m`;
    if (minutes === 0) return `${hoursInt}h`;
    return `${hoursInt}h ${minutes}m`;
  };

  // Calculate fare per kilometer
  const calculateFarePerKm = (fare, distance) => {
    const fareNum = parseFloat(fare.replace('$', ''));
    const distanceNum = parseFloat(distance);
    if (isNaN(fareNum) || isNaN(distanceNum) || distanceNum === 0) return '$0.00/km';
    return `$${(fareNum / distanceNum).toFixed(2)}/km`;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Routes Management</h1>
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
              setEditingRoute(null);
              setFormData({ from: '', to: '', distance: '', fare: '', stops: '', status: 'Active' });
              setShowForm(true);
            }}
          >
            <span style={{ marginRight: '5px' }}>+</span>
            Add New Route
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group">
            <label>Search Routes</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by city or distance..."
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
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="form-group">
            <label>Sort By</label>
            <select
              className="form-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="from">From City (A-Z)</option>
              <option value="to">To City (A-Z)</option>
              <option value="distance">Distance (Low-High)</option>
              <option value="fare">Fare (Low-High)</option>
              <option value="stops">Stops (Low-High)</option>
              <option value="passengers">Popularity (High-Low)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Items Per Page</label>
            <select
              className="form-control"
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px', color: '#6b7280', fontSize: '14px' }}>
          Showing {filteredRoutes.length} of {routes.length} routes
          {searchTerm && ` • Search: "${searchTerm}"`}
          {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3>
            {editingRoute ? 'Edit Route' : 'Add New Route'}
            {editingRoute && (
              <span style={{ fontSize: '14px', color: '#6b7280', marginLeft: '10px' }}>
                Editing: {editingRoute.from} → {editingRoute.to}
              </span>
            )}
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {/* From City */}
              <div className="form-group">
                <label>From City *</label>
                <select
                  className="form-control"
                  value={formData.from}
                  onChange={(e) => setFormData({...formData, from: e.target.value})}
                  required
                >
                  <option value="">Select Departure City</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              
              {/* To City */}
              <div className="form-group">
                <label>To City *</label>
                <select
                  className="form-control"
                  value={formData.to}
                  onChange={(e) => setFormData({...formData, to: e.target.value})}
                  required
                >
                  <option value="">Select Destination City</option>
                  {cities
                    .filter(city => city !== formData.from) // Filter out the selected "from" city
                    .map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))
                  }
                </select>
                {formData.from && formData.to && formData.from === formData.to && (
                  <small style={{ color: '#ef4444', marginTop: '5px', display: 'block' }}>
                    From and To cities must be different
                  </small>
                )}
              </div>
              
              {/* Distance */}
              <div className="form-group">
                <label>Distance (km) *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.distance}
                    onChange={(e) => setFormData({...formData, distance: e.target.value})}
                    placeholder="e.g., 340"
                    required
                    min="1"
                    step="1"
                  />
                  <span style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#6b7280'
                  }}>
                    km
                  </span>
                </div>
                {formData.distance && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Estimated duration: {calculateDuration(formData.distance)}
                  </small>
                )}
              </div>
              
              {/* Fare */}
              <div className="form-group">
                <label>Fare ($) *</label>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ 
                    marginRight: '5px', 
                    padding: '8px 12px',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #d1d5db',
                    borderRight: 'none',
                    borderTopLeftRadius: '4px',
                    borderBottomLeftRadius: '4px'
                  }}>$</span>
                  <input
                    type="number"
                    className="form-control"
                    style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                    value={formData.fare}
                    onChange={(e) => setFormData({...formData, fare: e.target.value})}
                    placeholder="45"
                    required
                    min="0"
                    step="0.01"
                  />
                </div>
                {formData.fare && formData.distance && (
                  <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                    Rate: {calculateFarePerKm(`$${formData.fare}`, formData.distance)}
                  </small>
                )}
              </div>
              
              {/* Stops */}
              <div className="form-group">
                <label>Number of Stops *</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.stops}
                  onChange={(e) => setFormData({...formData, stops: e.target.value})}
                  placeholder="4"
                  required
                  min="0"
                  max="20"
                />
                <small style={{ color: '#6b7280', marginTop: '5px', display: 'block' }}>
                  Stops between cities (0 for direct routes)
                </small>
              </div>
              
              {/* Status */}
              <div className="form-group">
                <label>Route Status</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input
                      type="radio"
                      name="status"
                      value="Active"
                      checked={formData.status === 'Active'}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    />
                    <span className="status-badge status-active">Active</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input
                      type="radio"
                      name="status"
                      value="Inactive"
                      checked={formData.status === 'Inactive'}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    />
                    <span className="status-badge status-inactive">Inactive</span>
                  </label>
                </div>
              </div>
            </div>
            
            {/* Route Preview */}
            {formData.from && formData.to && formData.distance && formData.fare && (
              <div className="card" style={{ 
                marginTop: '20px', 
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd'
              }}>
                <h4 style={{ color: '#0369a1', marginBottom: '10px' }}>Route Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
                  <div>
                    <strong>Route:</strong> {formData.from} → {formData.to}
                  </div>
                  <div>
                    <strong>Distance:</strong> {formData.distance}km
                  </div>
                  <div>
                    <strong>Fare:</strong> ${formData.fare}
                  </div>
                  <div>
                    <strong>Duration:</strong> {calculateDuration(formData.distance)}
                  </div>
                  <div>
                    <strong>Stops:</strong> {formData.stops || 0}
                  </div>
                  <div>
                    <strong>Rate:</strong> {calculateFarePerKm(`$${formData.fare}`, formData.distance)}
                  </div>
                </div>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-primary">
                {editingRoute ? 'Update Route' : 'Save Route'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingRoute(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Routes Table */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>
                <button
                  className="btn-link"
                  onClick={() => handleSortChange('from')}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                  From City {sortBy === 'from' && '↓'}
                </button>
              </th>
              <th>
                <button
                  className="btn-link"
                  onClick={() => handleSortChange('to')}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                  To City {sortBy === 'to' && '↓'}
                </button>
              </th>
              <th>
                <button
                  className="btn-link"
                  onClick={() => handleSortChange('distance')}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                  Distance {sortBy === 'distance' && '↓'}
                </button>
              </th>
              <th>Duration</th>
              <th>
                <button
                  className="btn-link"
                  onClick={() => handleSortChange('fare')}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                  Fare {sortBy === 'fare' && '↓'}
                </button>
              </th>
              <th>Stops</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRoutes.length > 0 ? (
              currentRoutes.map((route) => (
                <tr key={route.id} style={{ transition: 'background-color 0.3s' }}>
                  <td>
                    <div>
                      <strong>{route.from}</strong>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        ID: {route.id}
                      </div>
                    </div>
                  </td>
                  <td>
                    <strong>{route.to}</strong>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Created: {route.createdAt}
                    </div>
                  </td>
                  <td>
                    <div>
                      <span>{route.distance}</span>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        Rate: {calculateFarePerKm(route.fare, route.distance)}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ color: '#4b5563' }}>
                      {calculateDuration(route.distance)}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 'bold', color: '#059669' }}>
                      {route.fare}
                    </span>
                    {route.passengers > 200 && (
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>
                        {route.passengers} passengers
                      </div>
                    )}
                  </td>
                  <td>
                    <div>
                      {route.stops}
                      {route.stops === 0 && (
                        <span style={{
                          fontSize: '10px',
                          padding: '2px 6px',
                          backgroundColor: '#dcfce7',
                          color: '#166534',
                          borderRadius: '10px',
                          marginLeft: '5px'
                        }}>
                          Direct
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <button
                      className={`status-badge ${route.status === 'Active' ? 'status-active' : 'status-inactive'}`}
                      onClick={() => toggleStatus(route.id)}
                      style={{ cursor: 'pointer', border: 'none', fontSize: '12px' }}
                    >
                      {route.status}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEdit(route)}
                        style={{ fontSize: '12px', padding: '4px 8px' }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleDelete(route.id)}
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
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ color: '#6b7280' }}>
                    No routes found. {searchTerm && `Try a different search term.`}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredRoutes.length > 0 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <div style={{ color: '#6b7280' }}>
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredRoutes.length)} of {filteredRoutes.length} routes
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

      {/* Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h4>Total Routes</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {routes.length}
          </p>
        </div>
        <div className="card">
          <h4>Active Routes</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            {routes.filter(r => r.status === 'Active').length}
          </p>
        </div>
        <div className="card">
          <h4>Total Distance</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {routes.reduce((sum, r) => sum + parseFloat(r.distance.replace('km', '')), 0).toLocaleString()}km
          </p>
        </div>
        <div className="card">
          <h4>Direct Routes</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
            {routes.filter(r => r.stops === 0).length}
          </p>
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
            <p>Are you sure you want to delete route #{routeToDelete}? This action cannot be undone.</p>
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
                  setRouteToDelete(null);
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

export default RoutesPage;