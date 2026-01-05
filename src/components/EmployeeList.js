import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import '../styles/employeeList.css';

const EmployeeList = ({ onEdit, onDelete, searchTerm, filters, refreshTrigger }) => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, [refreshTrigger]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('Failed to fetch employees:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = [...employees];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((emp) =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Gender filter
    if (filters.gender) {
      filtered = filtered.filter((emp) => emp.gender === filters.gender);
    }

    // Active/Inactive filter
    if (filters.status !== null) {
      filtered = filtered.filter((emp) => emp.isActive === filters.status);
    }

    setFilteredEmployees(filtered);
  }, [employees, searchTerm, filters]);

  const handleToggleActive = async (id, currentStatus) => {
    try {
      await employeeService.updateEmployee(id, { isActive: !currentStatus });
      fetchEmployees();
    } catch (error) {
      console.error('Failed to update employee status:', error);
    }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=900,height=600');
    const table = document.querySelector('.employees-table');
    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Employee List</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background-color: #4A90E2; color: white; }
          tr:nth-child(even) { background-color: #f2f2f2; }
          h1 { color: #333; }
          .print-date { color: #666; margin-top: 20px; }
        </style>
      </head>
      <body>
        <h1>Employee List Report</h1>
        <p>Generated on: ${new Date().toLocaleDateString()}</p>
        ${table.outerHTML}
        <div class="print-date">
          <p>Total Employees: ${filteredEmployees.length}</p>
        </div>
      </body>
      </html>
    `;
    printWindow.document.write(printContent);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  if (loading) {
    return <div className="loading">Loading employees...</div>;
  }

  if (filteredEmployees.length === 0) {
    return (
      <div className="empty-state">
        <p>No employees found. Try adjusting your filters or search.</p>
      </div>
    );
  }

  return (
    <div className="employee-list-container">
      <div className="list-actions">
        <button className="btn btn-print" onClick={handlePrint}>
          🖨 Print List
        </button>
      </div>
      <div className="table-wrapper">
        <table className="employees-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Profile</th>
              <th>Full Name</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>State</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>
                  {employee.image ? (
                    <img
                      src={employee.image}
                      alt={employee.fullName}
                      className="employee-avatar"
                    />
                  ) : (
                    <div className="employee-avatar-placeholder">
                      {employee.fullName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                  )}
                </td>
                <td>{employee.fullName}</td>
                <td>{employee.gender}</td>
                <td>{new Date(employee.dob).toLocaleDateString()}</td>
                <td>{employee.state}</td>
                <td>
                  <button
                    className={`status-toggle ${
                      employee.isActive ? 'active' : 'inactive'
                    }`}
                    onClick={() =>
                      handleToggleActive(employee.id, employee.isActive)
                    }
                    title="Click to toggle status"
                  >
                    {employee.isActive ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-edit"
                      onClick={() => onEdit(employee)}
                      title="Edit employee"
                    >
                      ✎
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => onDelete(employee.id)}
                      title="Delete employee"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
