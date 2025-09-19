import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './components/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import PrivateRoute from './components/PrivateRoute';
import MainLayout from './components/MainLayout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddUser from './pages/AddUser';
import Users from './pages/Users';
import EditUser from './pages/EditUser';
import Jobs from './pages/Jobs';
import AddJob from './pages/AddJob';
import EditJob from './pages/EditJob';
import Applications from './pages/Applications';
import SelectCandidateForm from './pages/SelectCandidateForm';
import SelectedCandidates from './pages/SelectedCandidates';
import ScheduleInterview from './pages/ScheduleInterview';
import SelectedCandidateDetailsForm from './pages/SelectedCandidateDetailsForm';
import EditProfile from './pages/EditProfile';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import VerifyOtp from './pages/VerifyOtp';

import { SidebarProvider } from './contexts/SidebarContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <SidebarProvider>
            <Routes>
              {/* Standalone routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/verify-otp" element={<VerifyOtp />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Routes with main layout */}
              <Route element={<MainLayout />}>
                  <Route element={<PrivateRoute allowedRoles={['admin']} />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/adduser" element={<AddUser />} />
                    <Route path="/edituser/:id" element={<EditUser />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/addjob" element={<AddJob />} />
                    <Route path="/editjob/:id" element={<EditJob />} />
                    <Route path="/selected-candidates" element={<SelectedCandidates />} />
                    <Route path="/schedule-interview/:id" element={<ScheduleInterview />} />
                    <Route path="/selected-candidate-details/:id" element={<SelectedCandidateDetailsForm />} />
                    <Route path="/edit-profile" element={<EditProfile />} />
                  </Route>

                  <Route element={<PrivateRoute allowedRoles={['jobseeker', 'employer', 'admin']} />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/user-dashboard" element={<Dashboard />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/select-candidate-form/:id" element={<SelectCandidateForm />} />
                  </Route>
              </Route>

              {/* Catch all - redirect to login if not found and not logged in */}
              <Route path="*" element={<Login />} />
            </Routes>
          </SidebarProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;