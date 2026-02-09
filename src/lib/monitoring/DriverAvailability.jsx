const DriverAvailability = () => {
  const drivers = [
    { id: 1, name: 'John Smith', status: 'Available', currentVehicle: 'Bus-ABC123', shift: 'Morning' },
    { id: 2, name: 'Mike Johnson', status: 'On Duty', currentVehicle: 'Bus-DEF456', shift: 'Morning' },
    { id: 3, name: 'Sarah Williams', status: 'On Leave', currentVehicle: '-', shift: '-' },
    { id: 4, name: 'David Brown', status: 'Available', currentVehicle: '-', shift: 'Evening' },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Driver Availability</h1>
      
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Driver Status</h3>
        
        <table className="table">
          <thead>
            <tr>
              <th>Driver ID</th>
              <th>Name</th>
              <th>Status</th>
              <th>Current Vehicle</th>
              <th>Shift</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id}>
                <td>{driver.id}</td>
                <td>{driver.name}</td>
                <td>
                  <span className={`status-badge ${
                    driver.status === 'Available' ? 'status-active' :
                    driver.status === 'On Duty' ? 'status-pending' :
                    'status-inactive'
                  }`}>
                    {driver.status}
                  </span>
                </td>
                <td>{driver.currentVehicle}</td>
                <td>{driver.shift}</td>
                <td>
                  <button className="btn btn-secondary">
                    View Schedule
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

export default DriverAvailability;