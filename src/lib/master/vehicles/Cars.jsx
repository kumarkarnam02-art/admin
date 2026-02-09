const Cars = () => {
  const cars = [
    { id: 1, model: 'Toyota Camry', registration: 'CAR-001', type: 'Sedan', status: 'Available' },
    { id: 2, model: 'Honda CR-V', registration: 'CAR-002', type: 'SUV', status: 'On Trip' },
    { id: 3, model: 'Toyota Hiace', registration: 'CAR-003', type: 'Van', status: 'Available' },
    { id: 4, model: 'Ford Transit', registration: 'CAR-004', type: 'Van', status: 'Maintenance' },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Cars Management</h1>
      
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>All Cars</h3>
          <button className="btn btn-primary">Add New Car</button>
        </div>
        
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Model</th>
              <th>Registration</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.model}</td>
                <td>{car.registration}</td>
                <td>{car.type}</td>
                <td>
                  <span className={`status-badge ${
                    car.status === 'Available' ? 'status-active' :
                    car.status === 'On Trip' ? 'status-pending' :
                    'status-inactive'
                  }`}>
                    {car.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-secondary" style={{ marginRight: '5px' }}>
                    Edit
                  </button>
                  <button className="btn btn-secondary">
                    Assign Driver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cars;