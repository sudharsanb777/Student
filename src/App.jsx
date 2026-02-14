import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar'; // We'll create this next
import Login from './pages/Login'; // Placeholder
import StudentDashboard from './pages/StudentDashboard'; // Placeholder
import FacultyDashboard from './pages/FacultyDashboard'; // Placeholder
import ReadinessReport from './pages/ReadinessReport'; // Placeholder
import AdminDashboard from './pages/AdminDashboard'; // Placeholder

// Temporary placeholder components until real ones are built
const Placeholder = ({ title }) => (
  <div className="container" style={{ padding: '2rem' }}>
    <h1>{title}</h1>
    <p>Component under construction...</p>
  </div>
);

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected Student Routes */}
        <Route element={<PrivateRoute allowedRoles={['student']} />}>
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/readiness-report" element={<ReadinessReport />} />
        </Route>

        {/* Protected Faculty Routes */}
        <Route element={<PrivateRoute allowedRoles={['faculty']} />}>
          <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
          {/* Faculty can also see detailed reports, passing ID? */}
          <Route path="/readiness-report/:studentId" element={<ReadinessReport />} />
        </Route>

        {/* Protected Admin Routes */}
        <Route element={<PrivateRoute allowedRoles={['admin']} />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
