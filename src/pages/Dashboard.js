import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { employeeService } from '../services/employeeService';
import DashboardSummary from '../components/DashboardSummary';
import EmployeeList from '../components/EmployeeList';
import EmployeeForm from '../components/EmployeeForm';
import SearchAndFilter from '../components/SearchAndFilter';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    gender: null,
    status: null,
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingEmployee) {
        await employeeService.updateEmployee(editingEmployee.id, formData);
      } else {
        await employeeService.addEmployee(formData);
      }
      setShowForm(false);
      setEditingEmployee(null);
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error('Failed to save employee:', error);
    }
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDeleteEmployee = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = async () => {
    try {
      await employeeService.deleteEmployee(deleteConfirm);
      setDeleteConfirm(null);
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error('Failed to delete employee:', error);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>📊 Employee Management Dashboard</h1>
        </div>
        <div className="header-right">
          <span className="user-info">Welcome, {user?.username}!</span>
          <button className="btn btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <DashboardSummary />

        <section className="employees-section">
          <div className="section-header">
            <h2>Employee Management</h2>
            <button
              className="btn btn-primary btn-lg"
              onClick={handleAddEmployee}
            >
              + Add New Employee
            </button>
          </div>

          {showForm && (
            <div className="form-modal-overlay">
              <div className="form-modal">
                <button
                  className="close-button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingEmployee(null);
                  }}
                >
                  ×
                </button>
                <EmployeeForm
                  employee={editingEmployee}
                  onSubmit={handleFormSubmit}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingEmployee(null);
                  }}
                />
              </div>
            </div>
          )}

          {deleteConfirm && (
            <div className="confirmation-modal-overlay">
              <div className="confirmation-modal">
                <h3>Delete Employee</h3>
                <p>Are you sure you want to delete this employee? This action cannot be undone.</p>
                <div className="modal-actions">
                  <button
                    className="btn btn-danger"
                    onClick={confirmDelete}
                  >
                    Delete
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setDeleteConfirm(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <SearchAndFilter
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filters={filters}
            onFilterChange={handleFilterChange}
          />

          <EmployeeList
            onEdit={handleEditEmployee}
            onDelete={handleDeleteEmployee}
            searchTerm={searchTerm}
            filters={filters}
            refreshTrigger={refreshTrigger}
          />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
