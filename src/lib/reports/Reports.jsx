import React, { useState } from 'react';

const Reports = () => {
  const [reportType, setReportType] = useState('financial');
  const [dateRange, setDateRange] = useState('week');
  const [autoGenerate, setAutoGenerate] = useState(true);
  const [emailReports, setEmailReports] = useState(true);
  const [detailedAnalytics, setDetailedAnalytics] = useState(false);

  const reportCategories = [
    { id: 'financial', name: 'Financial Reports', icon: '💰' },
    { id: 'operational', name: 'Operational Reports', icon: '🚌' },
    { id: 'customer', name: 'Customer Reports', icon: '👥' },
    { id: 'vehicle', name: 'Vehicle Reports', icon: '🔧' },
    { id: 'driver', name: 'Driver Reports', icon: '👨‍✈️' },
    { id: 'compliance', name: 'Compliance Reports', icon: '📋' },
  ];

  const allReports = {
    financial: [
      { 
        id: 1, 
        name: 'Daily Revenue Report', 
        description: 'Daily earnings, payment methods, and revenue streams',
        frequency: 'Daily',
        metrics: ['Total Revenue', 'Average Fare', 'Payment Methods'],
        format: ['PDF', 'Excel', 'CSV']
      },
      { 
        id: 2, 
        name: 'Profit & Loss Statement', 
        description: 'Income, expenses, and net profit analysis',
        frequency: 'Monthly',
        metrics: ['Gross Profit', 'Operating Costs', 'Net Profit'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 3, 
        name: 'Cash Flow Report', 
        description: 'Cash inflow and outflow tracking',
        frequency: 'Weekly',
        metrics: ['Cash In', 'Cash Out', 'Net Cash Flow'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 4, 
        name: 'Revenue by Route', 
        description: 'Revenue distribution across different routes',
        frequency: 'Weekly',
        metrics: ['Route Revenue', 'Passenger Count', 'Load Factor'],
        format: ['PDF', 'Excel', 'CSV']
      },
    ],
    operational: [
      { 
        id: 5, 
        name: 'Vehicle Utilization Report', 
        description: 'Vehicle usage, efficiency, and downtime analysis',
        frequency: 'Daily',
        metrics: ['Utilization Rate', 'Distance Covered', 'Idle Time'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 6, 
        name: 'Booking Trends Analysis', 
        description: 'Booking patterns, peak hours, and demand forecasting',
        frequency: 'Weekly',
        metrics: ['Peak Hours', 'Booking Volume', 'Cancellation Rate'],
        format: ['PDF', 'Excel', 'CSV']
      },
      { 
        id: 7, 
        name: 'On-Time Performance', 
        description: 'Schedule adherence and delay analysis',
        frequency: 'Daily',
        metrics: ['On-Time Rate', 'Average Delay', 'Delay Reasons'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 8, 
        name: 'Route Efficiency Report', 
        description: 'Route optimization and performance metrics',
        frequency: 'Monthly',
        metrics: ['Route Time', 'Fuel Efficiency', 'Stops Efficiency'],
        format: ['PDF', 'Excel']
      },
    ],
    customer: [
      { 
        id: 9, 
        name: 'Customer Feedback Report', 
        description: 'Ratings, reviews, and customer satisfaction analysis',
        frequency: 'Weekly',
        metrics: ['Avg Rating', 'Feedback Count', 'Common Issues'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 10, 
        name: 'Customer Segmentation Report', 
        description: 'Customer demographics and behavior analysis',
        frequency: 'Monthly',
        metrics: ['Customer Types', 'Booking Frequency', 'Loyalty Score'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 11, 
        name: 'Cancellation Analysis', 
        description: 'Cancellation reasons and impact analysis',
        frequency: 'Weekly',
        metrics: ['Cancellation Rate', 'Common Reasons', 'Revenue Impact'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 12, 
        name: 'Repeat Customer Report', 
        description: 'Customer retention and loyalty metrics',
        frequency: 'Monthly',
        metrics: ['Repeat Rate', 'Customer Lifetime Value', 'Retention Rate'],
        format: ['PDF', 'Excel']
      },
    ],
    vehicle: [
      { 
        id: 13, 
        name: 'Maintenance Schedule Report', 
        description: 'Upcoming maintenance and service history',
        frequency: 'Daily',
        metrics: ['Due Maintenance', 'Service History', 'Cost Analysis'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 14, 
        name: 'Fuel Consumption Report', 
        description: 'Fuel efficiency and consumption analysis',
        frequency: 'Weekly',
        metrics: ['Fuel Efficiency', 'Total Consumption', 'Cost per KM'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 15, 
        name: 'Vehicle Health Report', 
        description: 'Vehicle condition and performance metrics',
        frequency: 'Monthly',
        metrics: ['Health Score', 'Issue Count', 'Downtime'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 16, 
        name: 'Fleet Summary Report', 
        description: 'Complete fleet overview and status',
        frequency: 'Daily',
        metrics: ['Active Vehicles', 'Available Vehicles', 'Maintenance Due'],
        format: ['PDF', 'Excel']
      },
    ],
    driver: [
      { 
        id: 17, 
        name: 'Driver Performance Report', 
        description: 'Ratings, safety records, and performance metrics',
        frequency: 'Weekly',
        metrics: ['Safety Score', 'Customer Rating', 'On-Time Rate'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 18, 
        name: 'Driver Attendance Report', 
        description: 'Attendance, hours worked, and shift analysis',
        frequency: 'Daily',
        metrics: ['Attendance Rate', 'Hours Worked', 'Overtime'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 19, 
        name: 'Incident & Safety Report', 
        description: 'Accidents, incidents, and safety violations',
        frequency: 'Weekly',
        metrics: ['Incident Count', 'Severity Level', 'Resolution Time'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 20, 
        name: 'Driver Efficiency Report', 
        description: 'Route completion time and fuel efficiency',
        frequency: 'Monthly',
        metrics: ['Route Efficiency', 'Fuel Saving', 'Customer Feedback'],
        format: ['PDF', 'Excel']
      },
    ],
    compliance: [
      { 
        id: 21, 
        name: 'Regulatory Compliance Report', 
        description: 'Compliance with transportation regulations',
        frequency: 'Monthly',
        metrics: ['Compliance Score', 'Violations', 'Audit Status'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 22, 
        name: 'Insurance & License Report', 
        description: 'Insurance validity and license renewals',
        frequency: 'Weekly',
        metrics: ['Expiring Soon', 'Valid Documents', 'Renewal Due'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 23, 
        name: 'Safety Audit Report', 
        description: 'Safety compliance and audit findings',
        frequency: 'Quarterly',
        metrics: ['Audit Score', 'Findings', 'Corrective Actions'],
        format: ['PDF', 'Excel']
      },
      { 
        id: 24, 
        name: 'Environmental Compliance', 
        description: 'Emission standards and environmental regulations',
        frequency: 'Monthly',
        metrics: ['Emission Levels', 'Compliance Status', 'Improvements'],
        format: ['PDF', 'Excel']
      },
    ],
  };

  const recentReports = [
    { 
      id: 1, 
      name: 'Daily Revenue Report', 
      date: '2024-01-15', 
      type: 'Financial',
      size: '2.4 MB',
      generatedBy: 'System Auto',
      metrics: { revenue: '$2,450', bookings: 156, avgFare: '$15.71' }
    },
    { 
      id: 2, 
      name: 'Vehicle Utilization Report', 
      date: '2024-01-14', 
      type: 'Operational',
      size: '1.8 MB',
      generatedBy: 'Admin User',
      metrics: { utilization: '78%', vehicles: 42, active: 38 }
    },
    { 
      id: 3, 
      name: 'Weekly Summary', 
      date: '2024-01-13', 
      type: 'Financial',
      size: '3.2 MB',
      generatedBy: 'System Auto',
      metrics: { revenue: '$15,820', bookings: 980, growth: '+12%' }
    },
    { 
      id: 4, 
      name: 'Driver Performance', 
      date: '2024-01-12', 
      type: 'Driver',
      size: '1.5 MB',
      generatedBy: 'Manager',
      metrics: { avgRating: '4.7/5', incidents: 2, onTime: '94%' }
    },
    { 
      id: 5, 
      name: 'Customer Feedback', 
      date: '2024-01-11', 
      type: 'Customer',
      size: '0.9 MB',
      generatedBy: 'System Auto',
      metrics: { avgRating: '4.5/5', feedback: 87, positive: '92%' }
    },
  ];

  const quickReports = [
    { id: 1, name: 'Today\'s Revenue', icon: '💰', type: 'financial' },
    { id: 2, name: 'Active Vehicles', icon: '🚌', type: 'operational' },
    { id: 3, name: 'Pending Bookings', icon: '📅', type: 'operational' },
    { id: 4, name: 'Driver Schedule', icon: '👨‍✈️', type: 'driver' },
    { id: 5, name: 'Maintenance Due', icon: '🔧', type: 'vehicle' },
    { id: 6, name: 'Customer Complaints', icon: '⚠️', type: 'customer' },
  ];

  const handleGenerateReport = (report) => {
    alert(`Generating ${report.name} for the last ${dateRange}...\nFormat: PDF\nDate Range: ${dateRange}`);
  };

  const handleQuickReport = (report) => {
    setReportType(report.type);
    alert(`Generating ${report.name} report...`);
  };

  const handleDownload = (report) => {
    alert(`Downloading ${report.name}...`);
  };

  const handleSaveSettings = () => {
    alert('Report settings saved successfully!');
  };

  const currentReports = allReports[reportType] || [];

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Business Intelligence & Reports</h1>
      
      {/* Report Categories Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '20px',
        overflowX: 'auto',
        paddingBottom: '10px'
      }}>
        {reportCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setReportType(category.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              backgroundColor: reportType === category.id ? '#007bff' : '#f8f9fa',
              color: reportType === category.id ? 'white' : '#333',
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.3s ease'
            }}
          >
            <span style={{ fontSize: '18px' }}>{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>

      {/* Date Range Selector */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div>
          <label style={{ marginRight: '10px', fontWeight: '500' }}>Date Range:</label>
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            style={{ 
              padding: '8px 12px', 
              borderRadius: '4px', 
              border: '1px solid #ddd',
              backgroundColor: 'white'
            }}
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-primary">
            <span style={{ marginRight: '5px' }}>📊</span>
            Generate Dashboard
          </button>
          <button className="btn btn-secondary">
            <span style={{ marginRight: '5px' }}>📥</span>
            Export All
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        {/* Main Reports Section */}
        <div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>{reportCategories.find(c => c.id === reportType)?.name || 'Reports'}</h3>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>
                {currentReports.length} reports available
              </span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
              {currentReports.map((report) => (
                <div key={report.id} className="report-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ marginBottom: '8px' }}>{report.name}</h4>
                      <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '12px' }}>
                        {report.description}
                      </p>
                    </div>
                    <span className="frequency-badge">
                      {report.frequency}
                    </span>
                  </div>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '5px' }}>
                      Metrics included:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {report.metrics.map((metric, idx) => (
                        <span key={idx} className="metric-tag">
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '12px', color: '#6b7280', marginRight: '8px' }}>
                        Formats:
                      </span>
                      {report.format.map((fmt, idx) => (
                        <span key={idx} className="format-tag">
                          {fmt}
                        </span>
                      ))}
                    </div>
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleGenerateReport(report)}
                      style={{ padding: '6px 12px', fontSize: '14px' }}
                    >
                      Generate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Settings */}
          <div className="card" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Report Configuration</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
              <div>
                <h4 style={{ marginBottom: '10px' }}>Automation Settings</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="checkbox" 
                      checked={autoGenerate}
                      onChange={(e) => setAutoGenerate(e.target.checked)}
                    />
                    Auto-generate daily reports
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="checkbox" 
                      checked={emailReports}
                      onChange={(e) => setEmailReports(e.target.checked)}
                    />
                    Email reports to admin team
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="checkbox" 
                      checked={detailedAnalytics}
                      onChange={(e) => setDetailedAnalytics(e.target.checked)}
                    />
                    Include detailed analytics
                  </label>
                </div>
              </div>
              <div>
                <h4 style={{ marginBottom: '10px' }}>Export Settings</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label>
                    Default Format:
                    <select style={{ marginLeft: '10px', padding: '4px 8px' }}>
                      <option>PDF</option>
                      <option>Excel</option>
                      <option>CSV</option>
                    </select>
                  </label>
                  <label>
                    Time Zone:
                    <select style={{ marginLeft: '10px', padding: '4px 8px' }}>
                      <option>UTC</option>
                      <option>Local Time</option>
                    </select>
                  </label>
                  <label>
                    Data Retention:
                    <select style={{ marginLeft: '10px', padding: '4px 8px' }}>
                      <option>90 Days</option>
                      <option>180 Days</option>
                      <option>1 Year</option>
                      <option>Indefinite</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={handleSaveSettings}
              style={{ marginTop: '15px' }}
            >
              Save Configuration
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Recently Generated Reports */}
          <div className="card">
            <h3 style={{ marginBottom: '20px' }}>Recent Reports</h3>
            
            {recentReports.map((report) => (
              <div key={report.id} className="recent-report">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ marginBottom: '5px', fontSize: '14px' }}>{report.name}</h4>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      <div>{report.date} • {report.type}</div>
                      <div>{report.size} • {report.generatedBy}</div>
                    </div>
                  </div>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleDownload(report)}
                    style={{ padding: '4px 8px', fontSize: '12px' }}
                  >
                    Download
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '15px', marginTop: '10px', fontSize: '12px' }}>
                  {Object.entries(report.metrics).map(([key, value]) => (
                    <span key={key} style={{ color: '#374151' }}>
                      <strong>{key}:</strong> {value}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Reports */}
          <div className="card" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Quick Reports</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {quickReports.map((report) => (
                <button
                  key={report.id}
                  className="btn btn-secondary"
                  onClick={() => handleQuickReport(report)}
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    padding: '10px',
                    fontSize: '12px'
                  }}
                >
                  <span style={{ fontSize: '20px', marginBottom: '5px' }}>{report.icon}</span>
                  <span>{report.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Stats Summary */}
          <div className="card" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Report Statistics</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total Reports Generated:</span>
                <strong>1,248</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>This Month:</span>
                <strong>87</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Storage Used:</span>
                <strong>2.4 GB</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Most Popular:</span>
                <strong>Daily Revenue</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Auto-generated:</span>
                <strong>65%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .card {
          background: white;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .report-card {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 15px;
          background-color: white;
          transition: all 0.3s ease;
        }
        
        .report-card:hover {
          border-color: #007bff;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        .frequency-badge {
          display: inline-block;
          font-size: 11px;
          padding: 2px 8px;
          background-color: #e0e7ff;
          color: #3730a3;
          border-radius: 12px;
          font-weight: 500;
        }
        
        .metric-tag {
          display: inline-block;
          font-size: 11px;
          padding: 2px 6px;
          background-color: #f3f4f6;
          color: #4b5563;
          border-radius: 4px;
        }
        
        .format-tag {
          display: inline-block;
          font-size: 10px;
          padding: 1px 5px;
          background-color: #dcfce7;
          color: #166534;
          border-radius: 4px;
          margin-right: 4px;
        }
        
        .recent-report {
          border-bottom: 1px solid #e5e7eb;
          padding: 15px 0;
          margin-bottom: 10px;
        }
        
        .recent-report:last-child {
          border-bottom: none;
          margin-bottom: 0;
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
        
        @media (max-width: 1024px) {
          .grid-2fr-1fr {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .report-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Reports;