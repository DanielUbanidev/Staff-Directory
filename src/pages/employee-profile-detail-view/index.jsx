import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { useNotification } from '../../components/ui/NotificationToast';
import { useConfirmation } from '../../components/ui/ConfirmationDialog';
import LoadingOverlay from '../../components/ui/LoadingOverlay';
import ProfileHeader from './components/ProfileHeader';
import ContactInformation from './components/ContactInformation';
import EmploymentDetails from './components/EmploymentDetails';
import GradeLevelHistory from './components/GradeLevelHistory';
import NavigationControls from './components/NavigationControls';
import { useEmployeeContext } from '../../context/EmployeeContext';

const EmployeeProfileDetailView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { success, error } = useNotification();
  const { confirm } = useConfirmation();
  const { employees, gradeLevels, updateEmployee } = useEmployeeContext();
  
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentEmployee, setCurrentEmployee] = useState(null);

  useEffect(() => {
    const loadEmployeeData = async () => {
      setIsLoading(true);
      
      try {
        // Get employee data from navigation state or find by ID
        let employee = location?.state?.employee;
        
        if (!employee && location?.search) {
          // Try to get employee ID from URL params
          const urlParams = new URLSearchParams(location.search);
          const employeeId = urlParams.get('id');
          if (employeeId) {
            employee = employees.find(emp => emp.id === employeeId);
          }
        }
        
        if (!employee) {
          error('No employee data provided');
          navigate('/employee-directory-dashboard');
          return;
        }
        
        // Ensure employee has required fields with fallbacks
        const enhancedEmployee = {
          name: employee?.name || 'Unknown Employee',
          role: employee?.role || 'No Role Specified',
          department: employee?.department || 'No Department',
          gradeLevel: employee?.gradeLevel || 'No Grade',
          country: employee?.country || 'No Country',
          state: employee?.state || 'No State',
          address: employee?.address || 'No Address',
          // Add fallback avatar
          avatar: null, // Will show default user icon
          // Include all other fields as is
          ...employee
        };
        
        // Set the enhanced employee data
        setCurrentEmployee(enhancedEmployee);
        
      } catch (err) {
        error('Failed to load employee data');
        navigate('/employee-directory-dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    loadEmployeeData();
  }, [location?.state, location?.search, employees, navigate, error]);

  const handleSidebarToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleSidebarCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleEditProfile = () => {
    navigate('/add-edit-employee-form', { 
      state: { employee: currentEmployee } 
    });
  };

  const handleChangeGrade = async () => {
    const confirmed = await confirm({
      title: 'Change Grade Level',
      message: `Are you sure you want to change ${currentEmployee?.name}'s grade level?`,
      confirmText: 'Change Grade',
      type: 'default'
    });

    if (confirmed) {
      // Navigate to grade level management for bulk operations
      navigate('/grade-level-management');
      success(`Redirecting to grade level management for ${currentEmployee?.name}`);
    }
  };

  const handleDeleteProfile = async () => {
    const confirmed = await confirm({
      title: 'Delete Employee Profile',
      message: `Are you sure you want to delete ${currentEmployee?.name}'s profile? This action cannot be undone.`,
      confirmText: 'Delete Profile',
      cancelText: 'Cancel',
      type: 'destructive',
      details: 'All employee data will be permanently removed.'
    });

    if (confirmed) {
      // Navigate back to dashboard after deletion
      navigate('/employee-directory-dashboard');
      success(`Profile deletion initiated for ${currentEmployee?.name}`);
    }
  };

  const customBreadcrumbs = [
    { label: 'Dashboard', path: '/employee-directory-dashboard', isActive: false },
    { label: currentEmployee?.name || 'Employee Profile', path: '/employee-profile-detail-view', isActive: true }
  ];

  if (isLoading) {
    return <LoadingOverlay isLoading={true} message="Loading employee profile..." />;
  }

  if (!currentEmployee) {
    return <LoadingOverlay isLoading={false} message="Employee not found" />;
  }

  // Get current grade level info
  const currentGradeLevel = gradeLevels.find(level => level.id === currentEmployee.gradeLevel);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={handleSidebarToggle}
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
            <Breadcrumbs customBreadcrumbs={customBreadcrumbs} />
            
            {/* Profile Header */}
            <ProfileHeader 
              employee={currentEmployee}
              gradeLevel={currentGradeLevel}
              onEdit={handleEditProfile}
              onDelete={handleDeleteProfile}
            />

            {/* Navigation Controls */}
            <NavigationControls 
              onEdit={handleEditProfile}
              onChangeGrade={handleChangeGrade}
              onDelete={handleDeleteProfile}
            />

            {/* Profile Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <ContactInformation employee={currentEmployee} />
              </div>

              {/* Employment Details */}
              <div className="lg:col-span-2">
                <EmploymentDetails 
                  employee={currentEmployee}
                  gradeLevel={currentGradeLevel}
                />
              </div>
            </div>

            {/* Grade Level History */}
            <div className="mt-6">
              <GradeLevelHistory 
                employee={currentEmployee}
                gradeLevels={gradeLevels}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployeeProfileDetailView;