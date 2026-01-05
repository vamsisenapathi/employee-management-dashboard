import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import '../styles/dashboard.css';

const DashboardSummary = () => {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await employeeService.getStatistics();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="dashboard-summary">Loading...</div>;
  }

  return (
    <div className="dashboard-summary">
      <div className="summary-card total">
        <div className="card-icon">👥</div>
        <div className="card-content">
          <h3>Total Employees</h3>
          <p className="card-number">{stats.total}</p>
        </div>
      </div>
      <div className="summary-card active">
        <div className="card-icon">✓</div>
        <div className="card-content">
          <h3>Active</h3>
          <p className="card-number">{stats.active}</p>
        </div>
      </div>
      <div className="summary-card inactive">
        <div className="card-icon">⊘</div>
        <div className="card-content">
          <h3>Inactive</h3>
          <p className="card-number">{stats.inactive}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardSummary;
