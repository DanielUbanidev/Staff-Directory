import React, { createContext, useContext, useState, useEffect } from 'react';

const EmployeeContext = createContext();

export const useEmployeeContext = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployeeContext must be used within an EmployeeProvider');
  }
  return context;
};

export const EmployeeProvider = ({ children }) => {
  // Employee state
  const [employees, setEmployees] = useState([]);
  const [gradeLevels, setGradeLevels] = useState([
    {
      id: '1',
      name: 'LVL1 - Entry Level',
      description: 'Entry-level positions for new graduates and junior staff',
      color: 'bg-success',
      employeeCount: 0,
      salaryRange: { min: '35000', max: '50000' },
      permissions: ['view_employees', 'view_reports'],
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      name: 'LVL2 - Intermediate',
      description: 'Mid-level positions with 2-5 years experience',
      color: 'bg-primary',
      employeeCount: 0,
      salaryRange: { min: '50000', max: '75000' },
      permissions: ['view_employees', 'edit_employees', 'view_reports'],
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-02-10T14:30:00Z'
    },
    {
      id: '3',
      name: 'LVL3 - Senior Level',
      description: 'Senior positions with leadership responsibilities',
      color: 'bg-warning',
      employeeCount: 0,
      salaryRange: { min: '75000', max: '100000' },
      permissions: ['view_employees', 'edit_employees', 'delete_employees', 'view_reports', 'export_data'],
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-03-05T09:15:00Z'
    },
    {
      id: '4',
      name: 'LVL4 - Management',
      description: 'Management and executive positions',
      color: 'bg-error',
      employeeCount: 0,
      salaryRange: { min: '100000', max: '150000' },
      permissions: ['view_employees', 'edit_employees', 'delete_employees', 'manage_grades', 'view_reports', 'export_data', 'import_data', 'admin_access'],
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-03-20T16:45:00Z'
    },
    {
      id: '5',
      name: 'LVL0 - Intern',
      description: 'Internship and temporary positions',
      color: 'bg-purple-600',
      employeeCount: 0,
      salaryRange: { min: '25000', max: '35000' },
      permissions: ['view_employees'],
      isActive: false,
      createdAt: '2024-02-01T08:00:00Z',
      updatedAt: '2024-02-01T08:00:00Z'
    }
  ]);

  // Load initial data from localStorage
  useEffect(() => {
    const savedEmployees = JSON.parse(localStorage.getItem('employees') || '[]');
    setEmployees(savedEmployees);
    updateGradeLevelCounts(savedEmployees);
  }, []);

  // Update grade level employee counts
  const updateGradeLevelCounts = (employeeList) => {
    setGradeLevels(prev => prev.map(level => ({
      ...level,
      employeeCount: employeeList.filter(emp => emp.gradeLevel === level.id).length
    })));
  };

  // Add new employee
  const addEmployee = (employeeData) => {
    const newEmployee = {
      ...employeeData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedEmployees = [...employees, newEmployee];
    setEmployees(updatedEmployees);
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
    updateGradeLevelCounts(updatedEmployees);

    return newEmployee;
  };

  // Update existing employee
  const updateEmployee = (employeeId, updatedData) => {
    const updatedEmployees = employees.map(emp => 
      emp.id === employeeId 
        ? { ...emp, ...updatedData, updatedAt: new Date().toISOString() }
        : emp
    );

    setEmployees(updatedEmployees);
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
    updateGradeLevelCounts(updatedEmployees);

    return updatedEmployees.find(emp => emp.id === employeeId);
  };

  // Delete employee
  const deleteEmployee = (employeeId) => {
    const updatedEmployees = employees.filter(emp => emp.id !== employeeId);
    setEmployees(updatedEmployees);
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
    updateGradeLevelCounts(updatedEmployees);
  };

  // Bulk assign employees to grade level
  const bulkAssignGradeLevel = (employeeIds, gradeLevelId) => {
    const updatedEmployees = employees.map(emp => 
      employeeIds.includes(emp.id) 
        ? { ...emp, gradeLevel: gradeLevelId, updatedAt: new Date().toISOString() }
        : emp
    );

    setEmployees(updatedEmployees);
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
    updateGradeLevelCounts(updatedEmployees);
  };

  // Update grade levels
  const updateGradeLevels = (newGradeLevels) => {
    setGradeLevels(newGradeLevels);
    updateGradeLevelCounts(employees);
  };

  const value = {
    employees,
    gradeLevels,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    bulkAssignGradeLevel,
    updateGradeLevels,
    updateGradeLevelCounts
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};
