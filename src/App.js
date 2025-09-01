import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './components/AuthContext';
import PrivateRoute from './components/PrivateRoute';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddUser from './pages/AddUser';
import Users from './pages/Users';
import EditUser from './pages/EditUser';
import Jobs from './pages/Jobs'; // New Import
import AddJob from './pages/AddJob'; // New Import
import EditJob from './pages/EditJob'; // New Import
import Applications from './pages/Applications'; // New Import
import SelectCandidateForm from './pages/SelectCandidateForm'; // New Import
import SelectedCandidates from './pages/SelectedCandidates'; // New Import
import ScheduleInterview from './pages/ScheduleInterview'; // New Import
import SelectedCandidateDetailsForm from './pages/SelectedCandidateDetailsForm'; // New Import
import Header from './components/Header';
import Footer from './components/Footer';

import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />

              {/* Protected Routes */}
              {/* Admin Protected Routes */}
              <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                <Route path="/dashboard" element={<Dashboard />} /> {/* Admin Dashboard */}
                <Route path="/users" element={<Users />} />
                <Route path="/adduser" element={<AddUser />} />
                <Route path="/edituser/:id" element={<EditUser />} />
                <Route path="/jobs" element={<Jobs />} /> {/* Admin Jobs View */}
                <Route path="/addjob" element={<AddJob />} />
                <Route path="/editjob/:id" element={<EditJob />} />
                <Route path="/selected-candidates" element={<SelectedCandidates />} /> {/* New Route */}
                <Route path="/schedule-interview/:id" element={<ScheduleInterview />} /> {/* New Route */}
                <Route path="/selected-candidate-details/:id" element={<SelectedCandidateDetailsForm />} /> {/* New Route */}
                {/* Add other protected admin routes here */}
              </Route>

              {/* General User Protected Routes (accessible by jobseeker, employer, and admin) */}
              <Route element={<PrivateRoute allowedRoles={['jobseeker', 'employer', 'admin']} />}>
                <Route path="/" element={<Dashboard />} /> {/* Default route for all logged-in users */}
                <Route path="/user-dashboard" element={<Dashboard />} /> {/* User-specific dashboard */}
                <Route path="/jobs" element={<Jobs />} /> {/* General Jobs View for all users */}
                <Route path="/applications" element={<Applications />} />
                    <Route path="/select-candidate-form/:id" element={<SelectCandidateForm />} /> {/* New Route */} {/* Assuming Applications is a general user page */}
                {/* Add other general user routes here */}
              </Route>

              {/* Catch all - redirect to login if not found and not logged in */}
              <Route path="*" element={<Login />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
