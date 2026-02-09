const Approvals = () => {
  const pendingApprovals = [
    { 
      id: 1, 
      type: 'Group Booking with Advance', 
      requester: 'Tech Conference', 
      amount: '$2,500 (50% advance)', 
      date: '2024-01-15', 
      reason: 'Large group booking with advance payment requires manager approval',
      passengers: 45,
      travelDate: '2024-02-10',
      advancePaid: '$1,250'
    },
    { 
      id: 2, 
      type: 'Recurring Request', 
      requester: 'Corporate Client Inc.', 
      amount: '$800/week', 
      date: '2024-01-15', 
      reason: 'Daily employee shuttle service for 3 months',
      frequency: 'Daily',
      duration: '3 months',
      startDate: '2024-02-01'
    },
    { 
      id: 3, 
      type: 'Reschedule Request', 
      requester: 'John Smith', 
      amount: '$120 (no fee)', 
      date: '2024-01-14', 
      reason: 'Customer request to reschedule due to flight delay',
      originalDate: '2024-01-20 08:00',
      newDate: '2024-01-20 14:30',
      bookingRef: '#BK789012'
    },
    { 
      id: 4, 
      type: 'Bus Split Request', 
      requester: 'University Transport', 
      amount: '$1,200 → $600 + $600', 
      date: '2024-01-14', 
      reason: 'Route optimization request - split single bus into two routes',
      originalPassengers: 52,
      split1: 'Route A: 26 passengers',
      split2: 'Route B: 26 passengers',
      busesRequired: 2
    },
    { 
      id: 5, 
      type: 'Group Booking with Advance', 
      requester: 'Wedding Party', 
      amount: '$1,800 (60% advance)', 
      date: '2024-01-13', 
      reason: 'Wedding transportation for guests',
      passengers: 35,
      travelDate: '2024-01-28',
      advancePaid: '$1,080'
    },
    { 
      id: 6, 
      type: 'Recurring Request', 
      requester: 'City Sports Team', 
      amount: '$450/week', 
      date: '2024-01-13', 
      reason: 'Weekly training sessions transportation',
      frequency: 'Weekly',
      duration: '6 months',
      startDate: '2024-02-15'
    },
  ];

  const handleApprove = (id) => {
    alert(`Approved request #${id}`);
  };

  const handleReject = (id) => {
    alert(`Rejected request #${id}`);
  };

  const getRequestDetails = (request) => {
    switch(request.type) {
      case 'Group Booking with Advance':
        return (
          <div style={{ fontSize: '0.85em', color: '#555' }}>
            <div>Passengers: {request.passengers}</div>
            <div>Travel Date: {request.travelDate}</div>
            <div>Advance Paid: {request.advancePaid}</div>
          </div>
        );
      case 'Recurring Request':
        return (
          <div style={{ fontSize: '0.85em', color: '#555' }}>
            <div>Frequency: {request.frequency}</div>
            <div>Duration: {request.duration}</div>
            <div>Start: {request.startDate}</div>
          </div>
        );
      case 'Reschedule Request':
        return (
          <div style={{ fontSize: '0.85em', color: '#555' }}>
            <div>Original: {request.originalDate}</div>
            <div>New Time: {request.newDate}</div>
            <div>Booking: {request.bookingRef}</div>
          </div>
        );
      case 'Bus Split Request':
        return (
          <div style={{ fontSize: '0.85em', color: '#555' }}>
            <div>Total Passengers: {request.originalPassengers}</div>
            <div>{request.split1}</div>
            <div>{request.split2}</div>
            <div>Buses Required: {request.busesRequired}</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Booking Approvals</h1>
      
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Pending Approvals</h3>
        
        <table className="table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Type</th>
              <th>Requester</th>
              <th>Amount/Details</th>
              <th>Date</th>
              <th>Reason</th>
              <th>Additional Details</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingApprovals.map((request) => (
              <tr key={request.id}>
                <td>#REQ{request.id.toString().padStart(4, '0')}</td>
                <td>
                  <span className={`request-type ${request.type.replace(/\s+/g, '-').toLowerCase()}`}>
                    {request.type}
                  </span>
                </td>
                <td>{request.requester}</td>
                <td>
                  <strong>{request.amount}</strong>
                </td>
                <td>{request.date}</td>
                <td>{request.reason}</td>
                <td style={{ maxWidth: '200px' }}>
                  {getRequestDetails(request)}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn btn-success" 
                      onClick={() => handleApprove(request.id)}
                      style={{ minWidth: '80px' }}
                    >
                      Approve
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleReject(request.id)}
                      style={{ minWidth: '80px' }}
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h3>Approval Guidelines</h3>
        <div style={{ marginTop: '15px' }}>
          <p><strong>Group Bookings with Advance Payment:</strong></p>
          <p>✓ Advance payments above 40% require manager approval</p>
          <p>✓ Groups larger than 30 passengers need safety review</p>
          <p>✓ Full payment must be completed 48 hours before travel</p>
          
          <p style={{ marginTop: '10px' }}><strong>Recurring Requests:</strong></p>
          <p>✓ Contracts longer than 1 month require legal review</p>
          <p>✓ Weekly recurring services need operations approval</p>
          <p>✓ Minimum 2-week notice for service cancellation</p>
          
          <p style={{ marginTop: '10px' }}><strong>Reschedule Requests:</strong></p>
          <p>✓ Free rescheduling allowed up to 24 hours before departure</p>
          <p>✓ Same-day reschedules require availability check</p>
          <p>✓ Multiple reschedules may incur fees</p>
          
          <p style={{ marginTop: '10px' }}><strong>Bus Split Requests:</strong></p>
          <p>✓ Route optimization must maintain passenger convenience</p>
          <p>✓ Minimum 25 passengers required for split consideration</p>
          <p>✓ Additional buses must be available in fleet</p>
          
          <p style={{ marginTop: '10px', fontWeight: 'bold', color: '#d9534f' }}>
            ⚠ All approvals should be processed within 24 hours
          </p>
        </div>
      </div>

      <style jsx>{`
        .request-type {
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.85em;
          font-weight: 500;
        }
        
        .group-booking-with-advance {
          background-color: #e3f2fd;
          color: #1565c0;
          border: 1px solid #bbdefb;
        }
        
        .recurring-request {
          background-color: #f3e5f5;
          color: #7b1fa2;
          border: 1px solid #e1bee7;
        }
        
        .reschedule-request {
          background-color: #e8f5e9;
          color: #2e7d32;
          border: 1px solid #c8e6c9;
        }
        
        .bus-split-request {
          background-color: #fff3e0;
          color: #ef6c00;
          border: 1px solid #ffe0b2;
        }
        
        .btn-success {
          background-color: #28a745;
          border-color: #28a745;
        }
        
        .btn-success:hover {
          background-color: #218838;
          border-color: #1e7e34;
        }
        
        .btn-danger {
          background-color: #dc3545;
          border-color: #dc3545;
        }
        
        .btn-danger:hover {
          background-color: #c82333;
          border-color: #bd2130;
        }
        
        .table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .table th, .table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #dee2e6;
        }
        
        .table th {
          background-color: #f8f9fa;
          font-weight: 600;
        }
        
        .card {
          background: white;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
};

export default Approvals;