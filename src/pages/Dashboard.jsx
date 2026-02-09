import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Dashboard Tabs
  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'operations', name: 'Operations', icon: '🚌' },
    { id: 'bookings', name: 'Bookings', icon: '📅' },
    { id: 'financial', name: 'Financial', icon: '💰' },
    { id: 'maintenance', name: 'Maintenance', icon: '🔧' },
    { id: 'analytics', name: 'Analytics', icon: '📈' },
  ];

  // Overview Stats
  const overviewStats = [
    { title: 'Total Revenue', value: '$124,850', change: '+12.5%', icon: '💰', color: 'green' },
    { title: 'Total Bookings', value: '2,458', change: '+8.2%', icon: '📅', color: 'blue' },
    { title: 'Active Vehicles', value: '42', change: '+5', icon: '🚌', color: 'purple' },
    { title: 'Active Drivers', value: '38', change: '+3', icon: '👨‍✈️', color: 'yellow' },
    { title: 'On-Time Rate', value: '94.2%', change: '+2.1%', icon: '⏰', color: 'teal' },
    { title: 'Customer Rating', value: '4.7/5', change: '+0.3', icon: '⭐', color: 'orange' },
  ];

  // Operations Data
  const operationsData = {
    vehicleStatus: [
      { status: 'On Trip', count: 18, color: '#3b82f6' },
      { status: 'Available', count: 12, color: '#10b981' },
      { status: 'Maintenance', count: 8, color: '#f59e0b' },
      { status: 'Charging', count: 4, color: '#8b5cf6' },
    ],
    driverStatus: [
      { status: 'On Duty', count: 28, color: '#3b82f6' },
      { status: 'Available', count: 8, color: '#10b981' },
      { status: 'Off Duty', count: 6, color: '#6b7280' },
      { status: 'On Leave', count: 4, color: '#f59e0b' },
    ],
    activeTrips: [
      { id: 1, route: 'NYC → Boston', vehicle: 'BUS-001', driver: 'John D.', status: 'on-time', progress: 65 },
      { id: 2, route: 'Chicago → Detroit', vehicle: 'BUS-002', driver: 'Mike R.', status: 'delayed', progress: 30 },
      { id: 3, route: 'LA → SF', vehicle: 'BUS-003', driver: 'Sarah L.', status: 'on-time', progress: 80 },
      { id: 4, route: 'Miami → Orlando', vehicle: 'BUS-004', driver: 'Alex K.', status: 'early', progress: 45 },
    ],
  };

  // Bookings Data
  const bookingsData = {
    byType: [
      { type: 'Normal', count: 1245, revenue: '$62,250' },
      { type: 'Group', count: 48, revenue: '$24,000' },
      { type: 'Recurring', count: 15, revenue: '$7,500' },
      { type: 'Corporate', count: 22, revenue: '$16,500' },
    ],
    recentBookings: [
      { id: 1, customer: 'Tech Corp', type: 'Group', amount: '$2,500', status: 'Confirmed', date: 'Today' },
      { id: 2, customer: 'John Smith', type: 'Normal', amount: '$85', status: 'Pending', date: 'Today' },
      { id: 3, customer: 'University', type: 'Recurring', amount: '$1,200', status: 'Confirmed', date: 'Yesterday' },
      { id: 4, customer: 'Jane Doe', type: 'Normal', amount: '$120', status: 'Completed', date: 'Yesterday' },
    ],
    pendingActions: [
      { type: 'approvals', count: 8, icon: '✅' },
      { type: 'refunds', count: 5, icon: '💸' },
      { type: 'cancellations', count: 3, icon: '❌' },
      { type: 'reschedules', count: 6, icon: '📅' },
    ],
  };

  // Financial Data
  const financialData = {
    revenueTrend: [
      { month: 'Jan', revenue: 85000, expenses: 65000 },
      { month: 'Feb', revenue: 92000, expenses: 68000 },
      { month: 'Mar', revenue: 105000, expenses: 72000 },
      { month: 'Apr', revenue: 124850, expenses: 78000 },
    ],
    expenseBreakdown: [
      { category: 'Fuel', amount: '$32,000', percentage: 41 },
      { category: 'Maintenance', amount: '$18,500', percentage: 24 },
      { category: 'Salaries', amount: '$16,000', percentage: 21 },
      { category: 'Other', amount: '$11,500', percentage: 14 },
    ],
    topRoutes: [
      { route: 'NYC → Boston', revenue: '$18,500', bookings: 245 },
      { route: 'Chicago → Detroit', revenue: '$15,200', bookings: 190 },
      { route: 'LA → SF', revenue: '$14,800', bookings: 185 },
      { route: 'Miami → Orlando', revenue: '$12,500', bookings: 156 },
    ],
  };

  // Maintenance Data
  const maintenanceData = {
    upcoming: [
      { vehicle: 'BUS-001', type: 'Oil Change', due: '2 days', priority: 'high' },
      { vehicle: 'BUS-003', type: 'Brake Check', due: '5 days', priority: 'medium' },
      { vehicle: 'BUS-007', type: 'Tire Rotation', due: '1 week', priority: 'low' },
      { vehicle: 'BUS-012', type: 'Battery Check', due: '3 days', priority: 'high' },
    ],
    recent: [
      { vehicle: 'BUS-005', type: 'Engine Service', cost: '$1,200', date: '2 days ago' },
      { vehicle: 'BUS-008', type: 'AC Repair', cost: '$850', date: '3 days ago' },
      { vehicle: 'BUS-011', type: 'Wheel Alignment', cost: '$420', date: '5 days ago' },
    ],
    alerts: [
      { type: 'overdue', count: 2, message: 'Maintenance overdue' },
      { type: 'scheduled', count: 8, message: 'Scheduled this week' },
      { type: 'in-progress', count: 3, message: 'Currently in service' },
    ],
  };

  // Analytics Data
  const analyticsData = {
    peakHours: [
      { hour: '6-8 AM', bookings: 185 },
      { hour: '8-10 AM', bookings: 245 },
      { hour: '10-12 PM', bookings: 180 },
      { hour: '12-2 PM', bookings: 156 },
      { hour: '2-4 PM', bookings: 142 },
      { hour: '4-6 PM', bookings: 210 },
      { hour: '6-8 PM', bookings: 195 },
    ],
    customerMetrics: [
      { metric: 'Repeat Customers', value: '42%', change: '+5%' },
      { metric: 'New Customers', value: '58%', change: '+12%' },
      { metric: 'Cancellation Rate', value: '4.2%', change: '-1.8%' },
      { metric: 'Avg Booking Value', value: '$58', change: '+$4' },
    ],
    routeEfficiency: [
      { route: 'Route A', efficiency: '92%', load: '85%' },
      { route: 'Route B', efficiency: '88%', load: '78%' },
      { route: 'Route C', efficiency: '95%', load: '92%' },
      { route: 'Route D', efficiency: '84%', load: '75%' },
    ],
  };

  // Quick Actions
  const quickActions = [
    { name: 'New Booking', icon: '➕', path: '/admin/bookings/normal', color: 'blue' },
    { name: 'Assign Driver', icon: '👨‍✈️', path: '/admin/assignments/assign-vehicle-driver', color: 'green' },
    { name: 'Create Schedule', icon: '📅', path: '/admin/assignments/schedule', color: 'purple' },
    { name: 'Track Vehicle', icon: '📍', path: '/admin/monitoring/live-tracking', color: 'orange' },
    { name: 'Generate Report', icon: '📊', path: '/admin/reports', color: 'teal' },
    { name: 'Maintenance', icon: '🔧', path: '/admin/operations/maintenance', color: 'red' },
  ];

  // Recent Activity
  const recentActivity = [
    { action: 'New group booking confirmed', user: 'Sarah M.', time: '10 min ago', type: 'booking' },
    { action: 'Vehicle BUS-003 maintenance completed', user: 'Maintenance Team', time: '25 min ago', type: 'maintenance' },
    { action: 'Route assignment updated', user: 'Operations', time: '1 hour ago', type: 'assignment' },
    { action: 'Refund request approved', user: 'Finance', time: '2 hours ago', type: 'refund' },
    { action: 'New driver onboarded', user: 'HR', time: '3 hours ago', type: 'driver' },
  ];

  const handleQuickAction = (path) => {
    navigate(path);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderOverview = () => (
    <div className="overview-content">
      {/* Stats Grid */}
      <div className="stats-grid">
        {overviewStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-title">{stat.title}</span>
            </div>
            <div className="stat-content">
              <span className="stat-value">{stat.value}</span>
              <span className={`stat-change stat-change-${stat.color}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="card-title">Quick Actions</h3>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="quick-action-btn"
              onClick={() => handleQuickAction(action.path)}
              style={{ borderLeftColor: `var(--color-${action.color})` }}
            >
              <span className="action-icon">{action.icon}</span>
              <span className="action-text">{action.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="card-title">Recent Activity</h3>
        <div className="activity-list">
          {recentActivity.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon">
                {activity.type === 'booking' && '📅'}
                {activity.type === 'maintenance' && '🔧'}
                {activity.type === 'assignment' && '🔗'}
                {activity.type === 'refund' && '💸'}
                {activity.type === 'driver' && '👨‍✈️'}
              </div>
              <div className="activity-content">
                <p className="activity-action">{activity.action}</p>
                <div className="activity-meta">
                  <span className="activity-user">{activity.user}</span>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderOperations = () => (
    <div className="operations-content">
      <div className="operations-grid">
        {/* Vehicle Status */}
        <div className="card">
          <h3 className="card-title">Vehicle Status</h3>
          <div className="status-grid">
            {operationsData.vehicleStatus.map((status, index) => (
              <div key={index} className="status-item">
                <div className="status-header">
                  <div className="status-color" style={{ backgroundColor: status.color }} />
                  <span className="status-name">{status.status}</span>
                </div>
                <span className="status-count">{status.count} vehicles</span>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Status */}
        <div className="card">
          <h3 className="card-title">Driver Status</h3>
          <div className="status-grid">
            {operationsData.driverStatus.map((status, index) => (
              <div key={index} className="status-item">
                <div className="status-header">
                  <div className="status-color" style={{ backgroundColor: status.color }} />
                  <span className="status-name">{status.status}</span>
                </div>
                <span className="status-count">{status.count} drivers</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Trips */}
        <div className="card col-span-2">
          <h3 className="card-title">Active Trips</h3>
          <div className="trips-list">
            {operationsData.activeTrips.map((trip) => (
              <div key={trip.id} className="trip-item">
                <div className="trip-info">
                  <span className="trip-route">{trip.route}</span>
                  <span className="trip-details">{trip.vehicle} • {trip.driver}</span>
                </div>
                <div className="trip-status">
                  <span className={`status-badge status-${trip.status}`}>
                    {trip.status}
                  </span>
                  <div className="trip-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${trip.progress}%` }}
                      />
                    </div>
                    <span className="progress-text">{trip.progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="bookings-content">
      <div className="bookings-grid">
        {/* Booking Types */}
        <div className="card">
          <h3 className="card-title">Bookings by Type</h3>
          <div className="booking-types">
            {bookingsData.byType.map((type, index) => (
              <div key={index} className="booking-type-item">
                <div className="type-header">
                  <span className="type-name">{type.type}</span>
                  <span className="type-count">{type.count} bookings</span>
                </div>
                <div className="type-revenue">{type.revenue}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="card">
          <h3 className="card-title">Recent Bookings</h3>
          <div className="recent-bookings">
            {bookingsData.recentBookings.map((booking) => (
              <div key={booking.id} className="recent-booking-item">
                <div className="booking-header">
                  <span className="booking-customer">{booking.customer}</span>
                  <span className="booking-type">{booking.type}</span>
                </div>
                <div className="booking-details">
                  <span className="booking-amount">{booking.amount}</span>
                  <span className={`booking-status status-${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="booking-date">{booking.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Actions */}
        <div className="card">
          <h3 className="card-title">Pending Actions</h3>
          <div className="pending-actions">
            {bookingsData.pendingActions.map((action, index) => (
              <button
                key={index}
                className="pending-action-btn"
                onClick={() => navigate(`/admin/bookings/${action.type}`)}
              >
                <span className="action-icon">{action.icon}</span>
                <span className="action-text">
                  {action.type.charAt(0).toUpperCase() + action.type.slice(1)}
                </span>
                <span className="action-count">{action.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderFinancial = () => (
    <div className="financial-content">
      <div className="financial-grid">
        {/* Revenue Trend */}
        <div className="card col-span-2">
          <h3 className="card-title">Revenue Trend</h3>
          <div className="revenue-chart">
            {financialData.revenueTrend.map((month, index) => (
              <div key={index} className="chart-bar">
                <div className="bar-group">
                  <div 
                    className="bar revenue-bar"
                    style={{ height: `${(month.revenue / 150000) * 100}%` }}
                  >
                    <span className="bar-value">${(month.revenue / 1000).toFixed(0)}k</span>
                  </div>
                  <div 
                    className="bar expense-bar"
                    style={{ height: `${(month.expenses / 150000) * 100}%` }}
                  >
                    <span className="bar-value">${(month.expenses / 1000).toFixed(0)}k</span>
                  </div>
                </div>
                <span className="bar-label">{month.month}</span>
              </div>
            ))}
          </div>
          <div className="chart-legend">
            <div className="legend-item">
              <div className="legend-color revenue-color" />
              <span>Revenue</span>
            </div>
            <div className="legend-item">
              <div className="legend-color expense-color" />
              <span>Expenses</span>
            </div>
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="card">
          <h3 className="card-title">Expense Breakdown</h3>
          <div className="expense-breakdown">
            {financialData.expenseBreakdown.map((expense, index) => (
              <div key={index} className="expense-item">
                <div className="expense-header">
                  <span className="expense-category">{expense.category}</span>
                  <span className="expense-amount">{expense.amount}</span>
                </div>
                <div className="expense-bar">
                  <div 
                    className="expense-fill"
                    style={{ width: `${expense.percentage}%` }}
                  />
                </div>
                <span className="expense-percentage">{expense.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Routes */}
        <div className="card">
          <h3 className="card-title">Top Performing Routes</h3>
          <div className="top-routes">
            {financialData.topRoutes.map((route, index) => (
              <div key={index} className="route-item">
                <div className="route-info">
                  <span className="route-name">{route.route}</span>
                  <span className="route-bookings">{route.bookings} bookings</span>
                </div>
                <span className="route-revenue">{route.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderMaintenance = () => (
    <div className="maintenance-content">
      <div className="maintenance-grid">
        {/* Upcoming Maintenance */}
        <div className="card">
          <h3 className="card-title">Upcoming Maintenance</h3>
          <div className="upcoming-maintenance">
            {maintenanceData.upcoming.map((item, index) => (
              <div key={index} className={`maintenance-item priority-${item.priority}`}>
                <div className="maintenance-header">
                  <span className="vehicle-name">{item.vehicle}</span>
                  <span className="maintenance-type">{item.type}</span>
                </div>
                <div className="maintenance-details">
                  <span className="due-date">Due: {item.due}</span>
                  <span className={`priority-badge priority-${item.priority}`}>
                    {item.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Maintenance */}
        <div className="card">
          <h3 className="card-title">Recent Maintenance</h3>
          <div className="recent-maintenance">
            {maintenanceData.recent.map((item, index) => (
              <div key={index} className="maintenance-item">
                <div className="maintenance-header">
                  <span className="vehicle-name">{item.vehicle}</span>
                  <span className="maintenance-type">{item.type}</span>
                </div>
                <div className="maintenance-details">
                  <span className="maintenance-cost">{item.cost}</span>
                  <span className="maintenance-date">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance Alerts */}
        <div className="card">
          <h3 className="card-title">Maintenance Alerts</h3>
          <div className="maintenance-alerts">
            {maintenanceData.alerts.map((alert, index) => (
              <div key={index} className="alert-item">
                <div className="alert-header">
                  <span className="alert-type">{alert.message}</span>
                  <span className="alert-count">{alert.count}</span>
                </div>
                <button 
                  className="alert-action-btn"
                  onClick={() => navigate('/admin/operations/maintenance')}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="analytics-content">
      <div className="analytics-grid">
        {/* Peak Hours */}
        <div className="card col-span-2">
          <h3 className="card-title">Peak Booking Hours</h3>
          <div className="peak-hours-chart">
            {analyticsData.peakHours.map((hour, index) => (
              <div key={index} className="hour-bar">
                <div 
                  className="hour-fill"
                  style={{ height: `${(hour.bookings / 300) * 100}%` }}
                />
                <div className="hour-info">
                  <span className="hour-label">{hour.hour}</span>
                  <span className="hour-count">{hour.bookings}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Metrics */}
        <div className="card">
          <h3 className="card-title">Customer Metrics</h3>
          <div className="customer-metrics">
            {analyticsData.customerMetrics.map((metric, index) => (
              <div key={index} className="metric-item">
                <div className="metric-header">
                  <span className="metric-name">{metric.metric}</span>
                  <span className={`metric-change ${metric.change.startsWith('+') ? 'positive' : 'negative'}`}>
                    {metric.change}
                  </span>
                </div>
                <span className="metric-value">{metric.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Route Efficiency */}
        <div className="card">
          <h3 className="card-title">Route Efficiency</h3>
          <div className="route-efficiency">
            {analyticsData.routeEfficiency.map((route, index) => (
              <div key={index} className="route-item">
                <div className="route-header">
                  <span className="route-name">{route.route}</span>
                  <span className="route-efficiency-value">{route.efficiency}</span>
                </div>
                <div className="efficiency-bar">
                  <div 
                    className="efficiency-fill"
                    style={{ width: route.efficiency }}
                  />
                </div>
                <div className="route-details">
                  <span className="load-factor">Load: {route.load}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return renderOverview();
      case 'operations': return renderOperations();
      case 'bookings': return renderBookings();
      case 'financial': return renderFinancial();
      case 'maintenance': return renderMaintenance();
      case 'analytics': return renderAnalytics();
      default: return renderOverview();
    }
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">
            {formatDate(time)} • {formatTime(time)}
          </p>
        </div>
        <div className="dashboard-actions">
          <button className="action-btn primary">
            <span className="btn-icon">📊</span>
            <span className="btn-text">Generate Report</span>
          </button>
          <button className="action-btn secondary">
            <span className="btn-icon">🔔</span>
            <span className="btn-text">
              Notifications
              <span className="badge">5</span>
            </span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-name">{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {renderContent()}
      </div>

      <style jsx>{`
        :root {
          --color-blue: #3b82f6;
          --color-green: #10b981;
          --color-purple: #8b5cf6;
          --color-yellow: #f59e0b;
          --color-teal: #14b8a6;
          --color-orange: #f97316;
          --color-red: #ef4444;
        }

        .dashboard {
          padding: 20px;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 30px;
        }

        .dashboard-title {
          font-size: 28px;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
        }

        .dashboard-subtitle {
          font-size: 14px;
          color: #6b7280;
          margin: 5px 0 0 0;
        }

        .dashboard-actions {
          display: flex;
          gap: 10px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 8px;
          border: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }

        .action-btn.primary {
          background: var(--color-blue);
          color: white;
        }

        .action-btn.secondary {
          background: #f3f4f6;
          color: #374151;
          border: 1px solid #e5e7eb;
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        .btn-icon {
          font-size: 18px;
        }

        .badge {
          background: #ef4444;
          color: white;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 12px;
          margin-left: 8px;
        }

        /* Tabs */
        .dashboard-tabs {
          display: flex;
          gap: 2px;
          background: #f3f4f6;
          border-radius: 8px;
          padding: 4px;
          margin-bottom: 30px;
        }

        .tab-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 16px;
          border: none;
          background: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.3s;
        }

        .tab-btn.active {
          background: white;
          color: var(--color-blue);
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .tab-btn:hover:not(.active) {
          background: rgba(255,255,255,0.5);
        }

        .tab-icon {
          font-size: 18px;
        }

        /* Overview */
        .overview-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }

        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .stat-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }

        .stat-icon {
          font-size: 24px;
        }

        .stat-title {
          font-size: 14px;
          font-weight: 500;
          color: #6b7280;
        }

        .stat-content {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #1f2937;
        }

        .stat-change {
          font-size: 14px;
          padding: 2px 8px;
          border-radius: 12px;
          font-weight: 500;
        }

        .stat-change-green {
          background: #d1fae5;
          color: #065f46;
        }

        .stat-change-blue {
          background: #dbeafe;
          color: #1e40af;
        }

        .stat-change-purple {
          background: #ede9fe;
          color: #5b21b6;
        }

        .stat-change-yellow {
          background: #fef3c7;
          color: #92400e;
        }

        .stat-change-teal {
          background: #ccfbf1;
          color: #0f766e;
        }

        .stat-change-orange {
          background: #ffedd5;
          color: #9a3412;
        }

        /* Cards */
        .card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .card-title {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
          margin: 0 0 20px 0;
        }

        .col-span-2 {
          grid-column: span 2;
        }

        /* Quick Actions */
        .quick-actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 15px;
        }

        .quick-action-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          background: white;
          border: 1px solid #e5e7eb;
          border-left-width: 4px;
          border-radius: 8px;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s;
        }

        .quick-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          border-color: var(--color-blue);
        }

        .action-icon {
          font-size: 24px;
        }

        .action-text {
          flex: 1;
          font-size: 14px;
          font-weight: 500;
          color: #374151;
        }

        /* Activity List */
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .activity-icon {
          font-size: 20px;
          margin-top: 2px;
        }

        .activity-content {
          flex: 1;
        }

        .activity-action {
          font-size: 14px;
          color: #374151;
          margin: 0 0 4px 0;
        }

        .activity-meta {
          display: flex;
          gap: 12px;
          font-size: 12px;
          color: #6b7280;
        }

        /* Operations */
        .operations-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .status-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .status-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .status-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .status-color {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .status-name {
          font-size: 14px;
          font-weight: 500;
          color: #374151;
        }

        .status-count {
          font-size: 20px;
          font-weight: 700;
          color: #1f2937;
        }

        .trips-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .trip-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .trip-info {
          display: flex;
          flex-direction: column;
        }

        .trip-route {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .trip-details {
          font-size: 12px;
          color: #6b7280;
        }

        .trip-status {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }

        .status-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }

        .status-on-time {
          background: #d1fae5;
          color: #065f46;
        }

        .status-delayed {
          background: #fee2e2;
          color: #991b1b;
        }

        .status-early {
          background: #dbeafe;
          color: #1e40af;
        }

        .trip-progress {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .progress-bar {
          width: 100px;
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--color-blue);
          border-radius: 3px;
        }

        .progress-text {
          font-size: 12px;
          color: #6b7280;
        }

        /* Bookings */
        .bookings-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .booking-types {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .booking-type-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .type-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .type-name {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .type-count {
          font-size: 12px;
          color: #6b7280;
        }

        .type-revenue {
          font-size: 18px;
          font-weight: 700;
          color: var(--color-green);
        }

        .recent-bookings {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .recent-booking-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .booking-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .booking-customer {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .booking-type {
          font-size: 12px;
          padding: 2px 8px;
          background: #dbeafe;
          color: var(--color-blue);
          border-radius: 12px;
        }

        .booking-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .booking-amount {
          font-size: 16px;
          font-weight: 700;
          color: var(--color-green);
        }

        .booking-status {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }

        .status-confirmed {
          background: #d1fae5;
          color: #065f46;
        }

        .status-pending {
          background: #fef3c7;
          color: #92400e;
        }

        .status-completed {
          background: #dbeafe;
          color: #1e40af;
        }

        .booking-date {
          font-size: 12px;
          color: #6b7280;
        }

        .pending-actions {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .pending-action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .pending-action-btn:hover {
          background: #f3f4f6;
          border-color: var(--color-blue);
        }

        .action-count {
          margin-left: auto;
          background: var(--color-blue);
          color: white;
          font-size: 12px;
          padding: 2px 6px;
          border-radius: 12px;
        }

        /* Financial */
        .financial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .revenue-chart {
          display: flex;
          align-items: flex-end;
          gap: 20px;
          height: 200px;
          padding: 20px 0;
        }

        .chart-bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .bar-group {
          flex: 1;
          display: flex;
          align-items: flex-end;
          gap: 4px;
          width: 100%;
        }

        .bar {
          flex: 1;
          position: relative;
          border-radius: 4px 4px 0 0;
          min-height: 4px;
        }

        .revenue-bar {
          background: var(--color-green);
        }

        .expense-bar {
          background: var(--color-red);
        }

        .bar-value {
          position: absolute;
          top: -25px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 12px;
          font-weight: 500;
          color: #374151;
          white-space: nowrap;
        }

        .bar-label {
          font-size: 12px;
          color: #6b7280;
        }

        .chart-legend {
          display: flex;
          gap: 20px;
          margin-top: 20px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #374151;
        }

        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: 2px;
        }

        .revenue-color {
          background: var(--color-green);
        }

        .expense-color {
          background: var(--color-red);
        }

        .expense-breakdown {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .expense-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .expense-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .expense-category {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .expense-amount {
          font-size: 14px;
          font-weight: 700;
          color: var(--color-red);
        }

        .expense-bar {
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          margin-bottom: 8px;
          overflow: hidden;
        }

        .expense-fill {
          height: 100%;
          background: var(--color-red);
          border-radius: 3px;
        }

        .expense-percentage {
          font-size: 12px;
          color: #6b7280;
        }

        .top-routes {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .route-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .route-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .route-name {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .route-bookings {
          font-size: 12px;
          color: #6b7280;
        }

        .route-revenue {
          font-size: 18px;
          font-weight: 700;
          color: var(--color-green);
        }

        /* Maintenance */
        .maintenance-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .upcoming-maintenance,
        .recent-maintenance {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .maintenance-item {
          padding: 15px;
          border-radius: 8px;
          border-left: 4px solid;
        }

        .priority-high {
          background: #fef2f2;
          border-left-color: var(--color-red);
        }

        .priority-medium {
          background: #fffbeb;
          border-left-color: var(--color-yellow);
        }

        .priority-low {
          background: #f0f9ff;
          border-left-color: var(--color-blue);
        }

        .maintenance-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .vehicle-name {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .maintenance-type {
          font-size: 12px;
          color: #6b7280;
        }

        .maintenance-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .due-date {
          font-size: 12px;
          color: #6b7280;
        }

        .priority-badge {
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
        }

        .priority-high {
          background: #fee2e2;
          color: #991b1b;
        }

        .priority-medium {
          background: #fef3c7;
          color: #92400e;
        }

        .priority-low {
          background: #dbeafe;
          color: #1e40af;
        }

        .maintenance-cost {
          font-size: 14px;
          font-weight: 700;
          color: var(--color-red);
        }

        .maintenance-date {
          font-size: 12px;
          color: #6b7280;
        }

        .maintenance-alerts {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .alert-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .alert-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .alert-type {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .alert-count {
          background: var(--color-blue);
          color: white;
          font-size: 12px;
          padding: 2px 8px;
          border-radius: 12px;
        }

        .alert-action-btn {
          width: 100%;
          padding: 8px 16px;
          background: var(--color-blue);
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          cursor: pointer;
        }

        /* Analytics */
        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .peak-hours-chart {
          display: flex;
          align-items: flex-end;
          gap: 15px;
          height: 200px;
          padding: 20px 0;
        }

        .hour-bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .hour-fill {
          width: 100%;
          background: var(--color-blue);
          border-radius: 4px 4px 0 0;
          min-height: 4px;
        }

        .hour-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .hour-label {
          font-size: 12px;
          color: #6b7280;
        }

        .hour-count {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .customer-metrics {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .metric-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .metric-name {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .metric-change {
          font-size: 12px;
          padding: 2px 8px;
          border-radius: 12px;
        }

        .metric-change.positive {
          background: #d1fae5;
          color: #065f46;
        }

        .metric-change.negative {
          background: #fee2e2;
          color: #991b1b;
        }

        .metric-value {
          font-size: 18px;
          font-weight: 700;
          color: var(--color-green);
        }

        .route-efficiency {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .route-item {
          padding: 15px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .route-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .route-efficiency-value {
          font-size: 14px;
          font-weight: 700;
          color: var(--color-green);
        }

        .efficiency-bar {
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          margin-bottom: 8px;
          overflow: hidden;
        }

        .efficiency-fill {
          height: 100%;
          background: var(--color-green);
          border-radius: 3px;
        }

        .route-details {
          font-size: 12px;
          color: #6b7280;
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .operations-grid,
          .bookings-grid,
          .financial-grid,
          .maintenance-grid,
          .analytics-grid {
            grid-template-columns: 1fr;
          }

          .col-span-2 {
            grid-column: span 1;
          }
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            gap: 15px;
          }

          .dashboard-actions {
            width: 100%;
            flex-direction: column;
          }

          .dashboard-tabs {
            flex-wrap: wrap;
          }

          .tab-btn {
            flex: 1 0 calc(33.333% - 4px);
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .quick-actions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .stats-grid,
          .status-grid,
          .pending-actions,
          .quick-actions-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-tabs {
            flex-direction: column;
          }

          .tab-btn {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;