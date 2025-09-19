import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import axios from 'axios';
import { useAuth } from '../components/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [userCount, setUserCount] = useState(0);
  const [jobCount, setJobCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);
  const [selectedCandidateCount, setSelectedCandidateCount] = useState(0);

  const [recentUsers, setRecentUsers] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [recentSelectedCandidates, setRecentSelectedCandidates] = useState([]);

  const [userRoleData, setUserRoleData] = useState({ labels: [], datasets: [] });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        // Fetch counts and recent data
        const usersRes = await axios.get(`${API_BASE_URL}/api/users`, config);
        setUserCount(usersRes.data.length);
        setRecentUsers(usersRes.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));

        // Prepare data for User Role Pie Chart
        const roles = usersRes.data.map(u => u.role);
        const roleCounts = roles.reduce((acc, role) => {
          acc[role] = (acc[role] || 0) + 1;
          return acc;
        }, {});

        setUserRoleData({
          labels: Object.keys(roleCounts),
          datasets: [
            {
              label: '# of Users',
              data: Object.values(roleCounts),
              backgroundColor: [
                'rgba(255, 99, 132, 0.6)', // Red
                'rgba(54, 162, 235, 0.6)', // Blue
                'rgba(255, 206, 86, 0.6)', // Yellow
                'rgba(75, 192, 192, 0.6)', // Green
                'rgba(153, 102, 255, 0.6)', // Purple
              ],
              borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
              ],
              borderWidth: 1,
            },
          ],
        });

        const jobsRes = await axios.get(`${API_BASE_URL}/api/jobs`, config);
        setJobCount(jobsRes.data.length);
        setRecentJobs(jobsRes.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));

        const applicationsRes = await axios.get(`${API_BASE_URL}/api/applications`, config);
        setApplicationCount(applicationsRes.data.length);
        setRecentApplications(applicationsRes.data.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate)).slice(0, 5));

        const selectedCandidatesRes = await axios.get(`${API_BASE_URL}/api/selected-candidates`, config);
        setSelectedCandidateCount(selectedCandidatesRes.data.length);
        setRecentSelectedCandidates(selectedCandidatesRes.data.sort((a, b) => new Date(b.selectedAt) - new Date(a.selectedAt)).slice(0, 5));

        setLoading(false);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching dashboard data:', err);
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) return <div className="dashboard-container">Loading dashboard data...</div>;
  if (error) return <div className="dashboard-container error-message">Error: {error}</div>;

  return (
    <div className="dashboard-container">
      {/* Welcome Header */}
      <div className="dashboard-welcome">
        <div className="welcome-content">
          <h1 className="welcome-title">
            Good morning, <span className="welcome-name">{user?.name || 'Admin'}</span>
          </h1>
          <p className="welcome-subtitle">
            Here's what's happening with your placement management today
          </p>
        </div>
        <div className="welcome-actions">
          <div className="date-display">
            <div className="date-day">{new Date().getDate()}</div>
            <div className="date-info">
              <div className="date-month">{new Date().toLocaleDateString('en-US', { month: 'short' })}</div>
              <div className="date-year">{new Date().getFullYear()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="dashboard-stats">
        <div className="stats-row">
          <div className="stat-card primary-card">
            <div className="stat-header">
              <div className="stat-icon">💼</div>
              <div className="stat-trend positive">+12%</div>
            </div>
            <div className="stat-content">
              <div className="stat-number">{jobCount}</div>
              <div className="stat-label">Total Jobs</div>
              <div className="stat-sublabel">Active positions available</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon">👥</div>
              <div className="stat-trend positive">+8%</div>
            </div>
            <div className="stat-content">
              <div className="stat-number">{userCount}</div>
              <div className="stat-label">Total Users</div>
              <div className="stat-sublabel">Registered candidates</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon">📊</div>
              <div className="stat-trend negative">-3%</div>
            </div>
            <div className="stat-content">
              <div className="stat-number">{applicationCount}</div>
              <div className="stat-label">Applications</div>
              <div className="stat-sublabel">Pending reviews</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon">✅</div>
              <div className="stat-trend positive">+15%</div>
            </div>
            <div className="stat-content">
              <div className="stat-number">{selectedCandidateCount}</div>
              <div className="stat-label">Selected</div>
              <div className="stat-sublabel">Successfully hired</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-main-grid">
        <div className="main-content-left">
          {/* Recent Jobs */}
          <div className="recent-jobs-card">
            <div className="card-header">
              <h3>Recent Jobs</h3>
              <div className="schedule-controls">
                <button className="schedule-btn active">Today</button>
                <button className="schedule-btn">Tomorrow</button>
              </div>
            </div>
            <div className="jobs-list">
              {recentJobs.slice(0, 3).map((job, index) => (
                <div key={job._id} className="job-item">
                  <div className="job-route">
                    <div className="job-from">
                      <div className="job-code">{job.company}</div>
                      <div className="job-city">{job.location}</div>
                    </div>
                    <div className="job-path">
                      <div className="job-line"></div>
                      <div className="job-plane">💼</div>
                    </div>
                    <div className="job-to">
                      <div className="job-code">{job.title}</div>
                      <div className="job-city">{job.salary || 'Competitive'}</div>
                    </div>
                  </div>
                  <div className="job-details">
                    <div className="job-time">
                      <div className="departure-time">{new Date(job.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      <div className="arrival-time">Open</div>
                    </div>
                    <div className="job-info">
                      <div className="job-duration">{job.jobType}</div>
                      <div className="job-price">{job.experience}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="main-content-right">
          {/* Statistics Chart */}
          <div className="statistics-card">
            <h3>Statistics</h3>
            {userRoleData.labels.length > 0 ? (
              <div className="chart-container">
                <Pie 
                  data={{
                    ...userRoleData,
                    datasets: [{
                      ...userRoleData.datasets[0],
                      backgroundColor: [
                        'var(--color-primary)',
                        'var(--color-secondary)', 
                        'var(--color-accent)',
                        'var(--color-success)',
                        'var(--color-info)'
                      ]
                    }]
                  }}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'bottom',
                        labels: {
                          color: 'var(--color-text-primary)',
                          font: { size: 12 },
                          padding: 20
                        }
                      }
                    }
                  }}
                />
              </div>
            ) : (
              <div className="chart-placeholder">
                <div className="placeholder-icon">📊</div>
                <p>No data available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="dashboard-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <Link to="/jobs" className="action-card">
            <div className="action-icon">💼</div>
            <div className="action-content">
              <div className="action-title">Manage Jobs</div>
              <div className="action-subtitle">View and manage all job postings</div>
              <div className="action-stats">{jobCount} active</div>
            </div>
          </Link>

          <Link to="/users" className="action-card">
            <div className="action-icon">👥</div>
            <div className="action-content">
              <div className="action-title">User Management</div>
              <div className="action-subtitle">Control user accounts and roles</div>
              <div className="action-stats">{userCount} users</div>
            </div>
          </Link>

          <Link to="/applications" className="action-card">
            <div className="action-icon">📊</div>
            <div className="action-content">
              <div className="action-title">Applications</div>
              <div className="action-subtitle">Review pending applications</div>
              <div className="action-stats">{applicationCount} pending</div>
            </div>
          </Link>

          <Link to="/selected-candidates" className="action-card">
            <div className="action-icon">✅</div>
            <div className="action-content">
              <div className="action-title">Hired Candidates</div>
              <div className="action-subtitle">Track successful placements</div>
              <div className="action-stats">{selectedCandidateCount} hired</div>
            </div>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
