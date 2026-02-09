import React, { useState } from 'react';
const Refunds = () => {
  const [refundRequests, setRefundRequests] = useState([
    { 
      id: 1, 
      bookingId: 'BK000123', 
      customer: 'John Doe', 
      amount: '$50', 
      reason: 'Trip cancelled by customer', 
      date: '2024-01-14', 
      status: 'Pending',
      paymentMethod: 'Credit Card',
      originalBookingDate: '2024-01-20',
      cancellationTime: '48 hours before departure',
      refundMethod: 'Original Payment Method',
      processedDate: null,
      notes: 'Customer requested due to change in travel plans'
    },
    { 
      id: 2, 
      bookingId: 'BK000124', 
      customer: 'Jane Smith', 
      amount: '$18', 
      reason: 'Service cancellation', 
      date: '2024-01-14', 
      status: 'Approved',
      paymentMethod: 'PayPal',
      originalBookingDate: '2024-01-18',
      cancellationTime: 'Service cancelled by company',
      refundMethod: 'Original Payment Method',
      processedDate: '2024-01-15',
      notes: 'Bus maintenance issue - full refund processed'
    },
    { 
      id: 3, 
      bookingId: 'BK000125', 
      customer: 'Bob Johnson', 
      amount: '$140', 
      reason: 'No show due to emergency', 
      date: '2024-01-13', 
      status: 'Rejected',
      paymentMethod: 'Debit Card',
      originalBookingDate: '2024-01-12',
      cancellationTime: '2 hours before departure',
      refundMethod: 'N/A',
      processedDate: null,
      notes: 'Cancelled within no-refund window. Medical documentation provided but outside policy.'
    },
    { 
      id: 4, 
      bookingId: 'BK000126', 
      customer: 'Sarah Williams', 
      amount: '$75 (50%)', 
      reason: 'Partial cancellation', 
      date: '2024-01-15', 
      status: 'Pending',
      paymentMethod: 'Credit Card',
      originalBookingDate: '2024-01-22',
      cancellationTime: '18 hours before departure',
      refundMethod: 'Original Payment Method',
      processedDate: null,
      notes: 'Reduced group size from 10 to 5 passengers'
    },
    { 
      id: 5, 
      bookingId: 'BK000127', 
      customer: 'Tech Corp', 
      amount: '$1,200', 
      reason: 'Corporate booking cancellation', 
      date: '2024-01-15', 
      status: 'Processing',
      paymentMethod: 'Bank Transfer',
      originalBookingDate: '2024-02-05',
      cancellationTime: '72 hours before departure',
      refundMethod: 'Bank Transfer',
      processedDate: '2024-01-16',
      notes: 'Corporate contract - 7-day processing time applies'
    },
  ]);

  const [filterStatus, setFilterStatus] = useState('All');
  const [showDetails, setShowDetails] = useState(null);

  const handleApproveRefund = (id) => {
    setRefundRequests(prev => prev.map(refund => 
      refund.id === id 
        ? { 
            ...refund, 
            status: 'Approved',
            processedDate: new Date().toISOString().split('T')[0]
          }
        : refund
    ));
    alert(`Refund #RF${id.toString().padStart(4, '0')} approved and queued for processing`);
  };

  const handleRejectRefund = (id) => {
    setRefundRequests(prev => prev.map(refund => 
      refund.id === id 
        ? { ...refund, status: 'Rejected' }
        : refund
    ));
    alert(`Refund #RF${id.toString().padStart(4, '0')} rejected`);
  };

  const handleProcessRefund = () => {
    alert('Processing selected refunds...');
    // Implementation for bulk processing
  };

  const toggleDetails = (id) => {
    setShowDetails(showDetails === id ? null : id);
  };

  const filteredRefunds = filterStatus === 'All' 
    ? refundRequests 
    : refundRequests.filter(refund => refund.status === filterStatus);

  const getStatusStats = () => {
    const stats = {
      Pending: refundRequests.filter(r => r.status === 'Pending').length,
      Approved: refundRequests.filter(r => r.status === 'Approved').length,
      Processing: refundRequests.filter(r => r.status === 'Processing').length,
      Rejected: refundRequests.filter(r => r.status === 'Rejected').length,
    };
    stats.Total = refundRequests.length;
    return stats;
  };

  const statusStats = getStatusStats();

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Refund Management</h1>
      
      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
        <div className="stat-card" style={{ background: '#e3f2fd' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#1565c0' }}>Total Refunds</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{statusStats.Total}</p>
        </div>
        <div className="stat-card" style={{ background: '#fff3e0' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#ef6c00' }}>Pending</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{statusStats.Pending}</p>
        </div>
        <div className="stat-card" style={{ background: '#e8f5e9' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#2e7d32' }}>Approved</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{statusStats.Approved}</p>
        </div>
        <div className="stat-card" style={{ background: '#ffebee' }}>
          <h4 style={{ margin: '0 0 5px 0', color: '#c62828' }}>Rejected</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{statusStats.Rejected}</p>
        </div>
      </div>
      
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <h3 style={{ margin: 0 }}>Refund Requests</h3>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div>
              <label style={{ marginRight: '8px', fontSize: '14px' }}>Filter by Status:</label>
              <select 
                className="filter-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd' }}
              >
                <option value="All">All</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Processing">Processing</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <button className="btn btn-primary" onClick={handleProcessRefund}>
              <span style={{ marginRight: '5px' }}>⚡</span>
              Process Selected
            </button>
          </div>
        </div>
        
        <table className="table">
          <thead>
            <tr>
              <th>Refund ID</th>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Reason</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRefunds.map((refund) => (
              <>
                <tr key={refund.id}>
                  <td>#RF{refund.id.toString().padStart(4, '0')}</td>
                  <td>{refund.bookingId}</td>
                  <td>{refund.customer}</td>
                  <td>
                    <strong>{refund.amount}</strong>
                  </td>
                  <td>{refund.reason}</td>
                  <td>{refund.date}</td>
                  <td>
                    <span className={`status-badge ${
                      refund.status === 'Approved' ? 'status-approved' :
                      refund.status === 'Processing' ? 'status-processing' :
                      refund.status === 'Pending' ? 'status-pending' :
                      'status-rejected'
                    }`}>
                      {refund.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      <button 
                        className="btn btn-secondary" 
                        onClick={() => toggleDetails(refund.id)}
                        style={{ minWidth: '100px' }}
                      >
                        {showDetails === refund.id ? 'Hide Details' : 'View Details'}
                      </button>
                      {refund.status === 'Pending' && (
                        <>
                          <button 
                            className="btn btn-success" 
                            onClick={() => handleApproveRefund(refund.id)}
                            style={{ minWidth: '80px' }}
                          >
                            Approve
                          </button>
                          <button 
                            className="btn btn-danger"
                            onClick={() => handleRejectRefund(refund.id)}
                            style={{ minWidth: '80px' }}
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
                {showDetails === refund.id && (
                  <tr>
                    <td colSpan="8">
                      <div style={{ 
                        background: '#f8f9fa', 
                        padding: '15px', 
                        borderRadius: '4px',
                        margin: '10px 0'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                          <div>
                            <strong>Payment Method:</strong> {refund.paymentMethod}
                          </div>
                          <div>
                            <strong>Original Booking Date:</strong> {refund.originalBookingDate}
                          </div>
                          <div>
                            <strong>Cancellation Time:</strong> {refund.cancellationTime}
                          </div>
                          <div>
                            <strong>Refund Method:</strong> {refund.refundMethod}
                          </div>
                          {refund.processedDate && (
                            <div>
                              <strong>Processed Date:</strong> {refund.processedDate}
                            </div>
                          )}
                        </div>
                        <div style={{ marginTop: '10px' }}>
                          <strong>Notes:</strong> {refund.notes}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div className="card">
          <h3>Quick Refund Actions</h3>
          <div style={{ marginTop: '15px' }}>
            <button className="btn btn-primary" style={{ marginBottom: '10px', width: '100%' }}>
              Export Refund Report
            </button>
            <button className="btn btn-secondary" style={{ marginBottom: '10px', width: '100%' }}>
              View Today's Requests
            </button>
            <button className="btn btn-secondary" style={{ width: '100%' }}>
              Check Payment Gateway Status
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Refund Policy</h3>
          <div style={{ marginTop: '15px' }}>
            <div style={{ marginBottom: '10px' }}>
              <strong>Standard Refunds:</strong>
              <p>✓ Full refund if cancelled 24+ hours before departure</p>
              <p>✓ 50% refund if cancelled 12-24 hours before departure</p>
              <p>✓ No refund if cancelled less than 12 hours before departure</p>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <strong>Special Cases:</strong>
              <p>✓ Full refund if service is cancelled by the company</p>
              <p>✓ Medical emergencies: 75% refund with documentation</p>
              <p>✓ Corporate bookings: 7-day processing time</p>
            </div>
            <div>
              <strong>Processing Times:</strong>
              <p>✓ Credit/Debit Cards: 5-7 business days</p>
              <p>✓ PayPal: 3-5 business days</p>
              <p>✓ Bank Transfer: 7-10 business days</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .stat-card {
          padding: 15px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .status-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.85em;
          font-weight: 500;
          display: inline-block;
        }
        
        .status-pending {
          background-color: #fff3e0;
          color: #ef6c00;
          border: 1px solid #ffe0b2;
        }
        
        .status-approved {
          background-color: #e8f5e9;
          color: #2e7d32;
          border: 1px solid #c8e6c9;
        }
        
        .status-processing {
          background-color: #e3f2fd;
          color: #1565c0;
          border: 1px solid #bbdefb;
        }
        
        .status-rejected {
          background-color: #ffebee;
          color: #c62828;
          border: 1px solid #ffcdd2;
        }
        
        .btn {
          padding: 8px 16px;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        
        .btn-primary {
          background-color: #007bff;
          color: white;
        }
        
        .btn-primary:hover {
          background-color: #0056b3;
        }
        
        .btn-secondary {
          background-color: #6c757d;
          color: white;
        }
        
        .btn-secondary:hover {
          background-color: #545b62;
        }
        
        .btn-success {
          background-color: #28a745;
          color: white;
        }
        
        .btn-success:hover {
          background-color: #218838;
        }
        
        .btn-danger {
          background-color: #dc3545;
          color: white;
        }
        
        .btn-danger:hover {
          background-color: #c82333;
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
        
        .filter-select {
          padding: 8px 12px;
          border-radius: 4px;
          border: 1px solid #ddd;
          background-color: white;
        }
        
        @media (max-width: 768px) {
          .table th, .table td {
            padding: 8px;
            font-size: 14px;
          }
          
          .btn {
            padding: 6px 12px;
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default Refunds;