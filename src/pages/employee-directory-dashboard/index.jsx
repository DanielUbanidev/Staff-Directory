import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { NotificationProvider } from '../../components/ui/NotificationToast';
import { ConfirmationProvider, useConfirmation } from '../../components/ui/ConfirmationDialog';
import LoadingOverlay from '../../components/ui/LoadingOverlay';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import EmployeeTable from './components/EmployeeTable';
import EmployeeCard from './components/EmployeeCard';
import FilterBar from './components/FilterBar';
import StatsCards from './components/StatsCards';
import { useEmployeeContext } from '../../context/EmployeeContext';

// Inner component that uses the confirmation hook
const EmployeeDirectoryDashboardContent = () => {
  const navigate = useNavigate();
  const { confirm } = useConfirmation();
  const { employees, gradeLevels, deleteEmployee } = useEmployeeContext();
  
  // UI State
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'

  // Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGradeLevel, setSelectedGradeLevel] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleMobileSidebarToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleAddEmployee = () => {
    navigate('/add-edit-employee-form');
  };

  const handleEditEmployee = (employee) => {
    navigate('/add-edit-employee-form', { state: { employee } });
  };

  const handleViewEmployee = (employee) => {
    navigate('/employee-profile-detail-view', { state: { employee } });
  };

  const handleDeleteEmployee = async (employee) => {
    const shouldDelete = await confirm({
      title: 'Delete Employee',
      message: `Are you sure you want to delete ${employee.name}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      type: 'destructive',
      details: 'All employee data will be permanently removed.'
    });

    if (shouldDelete) {
      deleteEmployee(employee.id);
    }
  };

  const handleBulkDelete = async (selectedEmployees) => {
    const employeeNames = selectedEmployees.map(id => 
      employees.find(emp => emp.id === id)?.name
    ).filter(Boolean);

    const shouldDelete = await confirm({
      title: 'Bulk Delete Employees',
      message: `Are you sure you want to delete ${selectedEmployees.length} employee(s)?`,
      confirmText: 'Delete All',
      cancelText: 'Cancel',
      type: 'destructive',
      details: `This will permanently remove: ${employeeNames.join(', ')}`
    });

    if (shouldDelete) {
      selectedEmployees.forEach(id => deleteEmployee(id));
    }
  };

  // Filter and sort employees
  const filteredAndSortedEmployees = useMemo(() => {
    let filtered = employees.filter(employee => {
      const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           employee.department.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesGradeLevel = !selectedGradeLevel || employee.gradeLevel === selectedGradeLevel;
      
      return matchesSearch && matchesGradeLevel;
    });

    // Sort employees
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (sortConfig.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [employees, searchTerm, selectedGradeLevel, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedGradeLevel('');
  };

  if (isLoading) {
    return <LoadingOverlay isLoading={true} message="Loading employee directory..." />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={handleMobileSidebarToggle}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      <main className={`
        pt-16 transition-all duration-200 ease-out min-h-screen
        ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'}
      `}>
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <Breadcrumbs />
            
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-2xl font-semibold text-foreground mb-2">
                  Employee Directory
                </h1>
                <p className="text-muted-foreground">
                  Manage and view all employees in the organization
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setViewMode(viewMode === 'table' ? 'cards' : 'table')}
                  iconName={viewMode === 'table' ? 'Grid' : 'List'}
                  iconPosition="left"
                >
                  {viewMode === 'table' ? 'Card View' : 'Table View'}
                </Button>
                
                <Button
                  onClick={handleAddEmployee}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Add Employee
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <StatsCards employees={employees} gradeLevels={gradeLevels} />

            {/* Filter Bar */}
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedGradeLevel={selectedGradeLevel}
              onGradeLevelChange={setSelectedGradeLevel}
              gradeLevels={gradeLevels}
              employeeCount={filteredAndSortedEmployees.length}
              totalCount={employees.length}
              onClearFilters={handleClearFilters}
            />

            {/* Employee Display */}
            {viewMode === 'table' ? (
              <EmployeeTable
                employees={filteredAndSortedEmployees}
                onEdit={handleEditEmployee}
                onView={handleViewEmployee}
                onDelete={handleDeleteEmployee}
                onBulkDelete={handleBulkDelete}
                sortConfig={sortConfig}
                onSort={handleSort}
                gradeLevels={gradeLevels}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredAndSortedEmployees.map(employee => (
                  <EmployeeCard
                    key={employee.id}
                    employee={employee}
                    onEdit={() => handleEditEmployee(employee)}
                    onView={() => handleViewEmployee(employee)}
                    onDelete={() => handleDeleteEmployee(employee)}
                    gradeLevels={gradeLevels}
                  />
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredAndSortedEmployees.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Users" size={24} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No employees found
                </h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm || selectedGradeLevel 
                    ? 'Try adjusting your search or filter criteria'
                    : 'Get started by adding your first employee'
                  }
                </p>
                {!searchTerm && !selectedGradeLevel && (
                  <Button onClick={handleAddEmployee} iconName="Plus">
                    Add Employee
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

// Main component that provides the context providers
const EmployeeDirectoryDashboard = () => {
  return (
    <NotificationProvider>
      <ConfirmationProvider>
        <EmployeeDirectoryDashboardContent />
      </ConfirmationProvider>
    </NotificationProvider>
  );
};

export default EmployeeDirectoryDashboard;