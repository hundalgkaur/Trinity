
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
      <h1>Admin Dashboard</h1>
      {user && <p>Welcome, {user.name} ({user.role})!</p>}
      <button onClick={logout}>Logout</button>

      <div className="dashboard-summary">
        <div className="card">
          <h2>Total Users 👥</h2>
          <p>{userCount}</p>
        </div>
        <div className="card">
          <h2>Total Jobs 💼</h2>
          <p>{jobCount}</p>
        </div>
        <div className="card">
          <h2>Total Applications 📝</h2>
          <p>{applicationCount}</p>
        </div>
        <div className="card">
          <h2>Selected Candidates ✅</h2>
          <p>{selectedCandidateCount}</p>
        </div>
      </div>

      <div className="dashboard-recent-activity">
        <div className="recent-section">
          <h2>Recent Users</h2>
          {recentUsers.length === 0 ? (
            <p>No recent users.</p>
          ) : (
            <ul>
              {recentUsers.map(u => (
                <li key={u._id}><strong>{u.name}</strong> ({u.email}) - {u.role}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="recent-section">
          <h2>Recent Jobs</h2>
          {recentJobs.length === 0 ? (
            <p>No recent jobs.</p>
          ) : (
            <ul>
              {recentJobs.map(j => (
                <li key={j._id}><strong>{j.title}</strong> at {j.company} ({j.location})</li>
              ))}
            </ul>
          )}
        </div>

        <div className="recent-section">
          <h2>Recent Applications</h2>
          {recentApplications.length === 0 ? (
            <p>No recent applications.</p>
          ) : (
            <ul>
              {recentApplications.map(a => (
                <li key={a._id}><strong>{a.applicant ? a.applicant.name : 'N/A'}</strong> applied for <strong>{a.job ? a.job.title : 'N/A'}</strong> on {new Date(a.appliedDate).toLocaleDateString()}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="recent-section">
          <h2>Recent Selected Candidates</h2>
          {recentSelectedCandidates.length === 0 ? (
            <p>No recent selected candidates.</p>
          ) : (
            <ul>
              {recentSelectedCandidates.map(sc => (
                <li key={sc._id}><strong>{sc.name}</strong> for <strong>{sc.job ? sc.job.title : 'N/A'}</strong> (Selected: {new Date(sc.selectedDate).toLocaleDateString()})</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="dashboard-charts">
        <h2>User Role Distribution</h2>
        {userRoleData.labels.length > 0 ? (
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <Pie data={userRoleData} />
          </div>
        ) : (
          <p>No user role data available.</p>
        )}
      </div>

      <div className="dashboard-actions">
        <Link to="/adduser"><button className="action-button">Add New User</button></Link>
        <Link to="/users"><button className="action-button">Manage Users</button></Link>
        <Link to="/addjob"><button className="action-button">Add New Job</button></Link>
        <Link to="/jobs"><button className="action-button">Manage Jobs</button></Link>
        <Link to="/applications"><button className="action-button">Manage Applications</button></Link>
        <Link to="/selected-candidates"><button className="action-button">Manage Selected Candidates</button></Link>
      </div>
    </div>
  );
};

export default Dashboard;
