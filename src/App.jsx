import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';

// Master Components
import RoutesPage from './lib/master/routes/Routes';
import Buses from './lib/master/vehicles/Buses';
import Cars from './lib/master/vehicles/Cars';
import Drivers from './lib/master/drivers/Drivers';

// Assignment Components
import AssignRouteVehicle from './lib/assignments/AssignRouteVehicle';
import AssignVehicleDriver from './lib/assignments/AssignVehicleDriver';
import Schedule from './lib/assignments/Schedule';

// Monitoring Components
import TripStatus from './lib/monitoring/TripStatus';
import VehicleAvailability from './lib/monitoring/VehicleAvailability';
import DriverAvailability from './lib/monitoring/DriverAvailability';

// Booking Components
import NormalBookings from './lib/bookings/Normal';
import GroupBookings from './lib/bookings/Group';
import RecurringBookings from './lib/bookings/Recurring';
import OffPeakBookings from './lib/bookings/OffPeak';
import Approvals from './lib/bookings/Approvals';
import Refunds from './lib/bookings/Refunds';

// Reports
import Reports from './lib/reports/Reports';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          
          {/* Master Routes */}
          <Route path="master">
            <Route path="routes" element={<RoutesPage />} />
            <Route path="vehicles">
              <Route path="buses" element={<Buses />} />
              <Route path="cars" element={<Cars />} />
            </Route>
            <Route path="drivers" element={<Drivers />} />
          </Route>

          {/* Assignment Routes */}
          <Route path="assignments">
            <Route path="assign-route-vehicle" element={<AssignRouteVehicle />} />
            <Route path="assign-vehicle-driver" element={<AssignVehicleDriver />} />
            <Route path="schedule" element={<Schedule />} />
          </Route>

          {/* Monitoring Routes */}
          <Route path="monitoring">
            <Route path="trip-status" element={<TripStatus />} />
            <Route path="vehicle-availability" element={<VehicleAvailability />} />
            <Route path="driver-availability" element={<DriverAvailability />} />
          </Route>

          {/* Booking Routes */}
          <Route path="bookings">
            <Route path="normal" element={<NormalBookings />} />
            <Route path="group" element={<GroupBookings />} />
            <Route path="recurring" element={<RecurringBookings />} />
            <Route path="off-peak" element={<OffPeakBookings />} />
            <Route path="approvals" element={<Approvals />} />
            <Route path="refunds" element={<Refunds />} />
          </Route>

          {/* Reports Route */}
          <Route path="reports" element={<Reports />} />
        </Route>
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;