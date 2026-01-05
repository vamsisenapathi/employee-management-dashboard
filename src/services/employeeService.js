// Mock employee data
const mockEmployees = [
  {
    id: 1,
    fullName: 'John Smith',
    gender: 'Male',
    dob: '1990-05-15',
    state: 'California',
    isActive: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%234A90E2" width="100" height="100"/%3E%3Ctext x="50" y="50" font-size="40" fill="white" text-anchor="middle" dominant-baseline="central"%3EJS%3C/text%3E%3C/svg%3E',
  },
  {
    id: 2,
    fullName: 'Sarah Johnson',
    gender: 'Female',
    dob: '1992-08-22',
    state: 'Texas',
    isActive: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%23E94B3C" width="100" height="100"/%3E%3Ctext x="50" y="50" font-size="40" fill="white" text-anchor="middle" dominant-baseline="central"%3ESJ%3C/text%3E%3C/svg%3E',
  },
  {
    id: 3,
    fullName: 'Michael Brown',
    gender: 'Male',
    dob: '1988-03-10',
    state: 'New York',
    isActive: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%2350C878" width="100" height="100"/%3E%3Ctext x="50" y="50" font-size="40" fill="white" text-anchor="middle" dominant-baseline="central"%3EMB%3C/text%3E%3C/svg%3E',
  },
  {
    id: 4,
    fullName: 'Emily Davis',
    gender: 'Female',
    dob: '1995-11-30',
    state: 'Florida',
    isActive: false,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%23F5A623" width="100" height="100"/%3E%3Ctext x="50" y="50" font-size="40" fill="white" text-anchor="middle" dominant-baseline="central"%3EED%3C/text%3E%3C/svg%3E',
  },
  {
    id: 5,
    fullName: 'David Wilson',
    gender: 'Male',
    dob: '1987-07-18',
    state: 'Washington',
    isActive: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%239B59B6" width="100" height="100"/%3E%3Ctext x="50" y="50" font-size="40" fill="white" text-anchor="middle" dominant-baseline="central"%3EDW%3C/text%3E%3C/svg%3E',
  },
];

const STORAGE_KEY = 'employees';

const getStoredEmployees = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockEmployees));
    return mockEmployees;
  }
  return JSON.parse(stored);
};

export const employeeService = {
  // Get all employees
  getAllEmployees: () => {
    return Promise.resolve(getStoredEmployees());
  },

  // Get employee by ID
  getEmployeeById: (id) => {
    const employees = getStoredEmployees();
    return Promise.resolve(employees.find((emp) => emp.id === parseInt(id)));
  },

  // Add new employee
  addEmployee: (employee) => {
    const employees = getStoredEmployees();
    const newEmployee = {
      ...employee,
      id: Math.max(...employees.map((e) => e.id), 0) + 1,
    };
    employees.push(newEmployee);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    return Promise.resolve(newEmployee);
  },

  // Update employee
  updateEmployee: (id, updatedData) => {
    const employees = getStoredEmployees();
    const index = employees.findIndex((emp) => emp.id === parseInt(id));
    if (index !== -1) {
      employees[index] = { ...employees[index], ...updatedData };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
      return Promise.resolve(employees[index]);
    }
    return Promise.reject(new Error('Employee not found'));
  },

  // Delete employee
  deleteEmployee: (id) => {
    const employees = getStoredEmployees();
    const filtered = employees.filter((emp) => emp.id !== parseInt(id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return Promise.resolve();
  },

  // Get statistics
  getStatistics: () => {
    const employees = getStoredEmployees();
    return Promise.resolve({
      total: employees.length,
      active: employees.filter((e) => e.isActive).length,
      inactive: employees.filter((e) => !e.isActive).length,
    });
  },
};
