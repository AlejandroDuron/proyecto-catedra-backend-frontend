import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { isAuthenticated } from './api/auth'
import PageShell from './components/layout/PageShell'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Vehicles from './pages/Vehicles'
import Fleets from './pages/Fleets'
import Drivers from './pages/Drivers'
import RoutesPage from './pages/Routes'
import VehicleRoutes from './pages/VehicleRoutes'
import Fuel from './pages/Fuel'
import Maintenance from './pages/Maintenance'

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <PageShell />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/fleets" element={<Fleets />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/routes" element={<RoutesPage />} />
          <Route path="/vehicle-routes" element={<VehicleRoutes />} />
          <Route path="/fuel" element={<Fuel />} />
          <Route path="/maintenance" element={<Maintenance />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
