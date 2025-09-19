
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import JobDetail from './pages/JobDetail';

import Login from './pages/Login';
import Register from './pages/Register';
import ApplyForm from './pages/ApplyForm';
import Payment from './pages/Payment';
import EmployerDashboard from './pages/EmployerDashboard';
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import MyApplications from './pages/MyApplications';
import EditProfile from './pages/EditProfile';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './components/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext'; // Import ThemeProvider
import ThemeToggle from './components/ThemeToggle'; // Import ThemeToggle

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider> {/* Wrap with ThemeProvider */}
          <div className="App">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/services" element={<Services />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/payment/:jobId" element={<Payment />} />

                {/* Protected Routes */}
                <Route element={<PrivateRoute allowedRoles={['jobseeker', 'admin']} />}>
                  <Route path="/apply/:jobId" element={<ApplyForm />} />
                  <Route path="/jobseeker/dashboard" element={<JobSeekerDashboard />} />
                  <Route path="/applications" element={<MyApplications />} />
                  <Route path="/profile" element={<EditProfile />} />
                </Route>
                <Route element={<PrivateRoute allowedRoles={['employer', 'admin']} />}>
                  <Route path="/employer/dashboard" element={<EmployerDashboard />} />
                </Route>
              </Routes>
            </main>
            <Footer />
            <ThemeToggle /> {/* Add ThemeToggle here */}
          </div>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
