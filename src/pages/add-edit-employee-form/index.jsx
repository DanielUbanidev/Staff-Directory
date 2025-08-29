import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import { useNotification } from '../../components/ui/NotificationToast';
import { useConfirmation } from '../../components/ui/ConfirmationDialog';
import LoadingOverlay from '../../components/ui/LoadingOverlay';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { useEmployeeContext } from '../../context/EmployeeContext';

const AddEditEmployeeForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { success, error } = useNotification();
  const { confirm } = useConfirmation();
  const { 
    employees, 
    gradeLevels, 
    addEmployee, 
    updateEmployee, 
    deleteEmployee 
  } = useEmployeeContext();

  // UI State
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [originalData, setOriginalData] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    state: '',
    address: '',
    role: '',
    department: '',
    gradeLevel: ''
  });

  const [errors, setErrors] = useState({});
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(false);
  const [isLoadingStates, setIsLoadingStates] = useState(false);
  const [worldCitiesData, setWorldCitiesData] = useState([]);

  // Department options
  const departmentOptions = [
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'HR' },
    { value: 'finance', label: 'Finance' },
    { value: 'operations', label: 'Operations' },
    { value: 'design', label: 'Design' },
    { value: 'product', label: 'Product' },
    { value: 'legal', label: 'Legal' },
    { value: 'support', label: 'Support' }
  ];

  // Role options
  const roleOptions = [
    { value: 'software-engineer', label: 'Software Engineer' },
    { value: 'senior-software-engineer', label: 'Senior Software Engineer' },
    { value: 'tech-lead', label: 'Technical Lead' },
    { value: 'engineering-manager', label: 'Engineering Manager' },
    { value: 'product-manager', label: 'Product Manager' },
    { value: 'designer', label: 'Designer' },
    { value: 'senior-designer', label: 'Senior Designer' },
    { value: 'marketing-specialist', label: 'Marketing Specialist' },
    { value: 'sales-representative', label: 'Sales Representative' },
    { value: 'hr-coordinator', label: 'HR Coordinator' },
    { value: 'financial-analyst', label: 'Financial Analyst' },
    { value: 'operations-manager', label: 'Operations Manager' }
  ];

  // Load countries data
  useEffect(() => {
    const loadCountries = async () => {
      setIsLoadingCountries(true);
      try {
        // Fetch countries from the real API
        const response = await fetch('https://pkgstore.datahub.io/core/world-cities/world-cities_json/data/5b3dd46ad10990bca47b04b4739a02ba/world-cities_json.json');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Extract unique countries from the world cities data
        const uniqueCountries = [...new Set(data.map(city => city.country))].sort();
        const countryOptions = uniqueCountries.map(country => ({
          value: country,
          label: country
        }));
        
        setCountries(countryOptions);
        setWorldCitiesData(data); // Store all cities data for state/province lookup
      } catch (err) {
        console.error('Failed to load countries:', err);
        // Fallback to some common countries if API fails
        const fallbackCountries = [
          { value: 'United States', label: 'United States' },
          { value: 'Canada', label: 'Canada' },
          { value: 'United Kingdom', label: 'United Kingdom' },
          { value: 'Australia', label: 'Australia' },
          { value: 'Germany', label: 'Germany' },
          { value: 'France', label: 'France' },
          { value: 'India', label: 'India' },
          { value: 'Japan', label: 'Japan' },
          { value: 'Brazil', label: 'Brazil' },
          { value: 'Mexico', label: 'Mexico' }
        ];
        setCountries(fallbackCountries);
      } finally {
        setIsLoadingCountries(false);
      }
    };

    loadCountries();
  }, []);

  // Load states when country changes
  useEffect(() => {
    if (formData.country && worldCitiesData.length > 0) {
      const loadStates = async () => {
        setIsLoadingStates(true);
        try {
          // Filter cities by selected country and extract unique states
          const countryCities = worldCitiesData.filter(city => city.country === formData.country);
          const uniqueStates = [...new Set(countryCities.map(city => city.subcountry || city.state || city.admin_name))].filter(Boolean).sort();
          
          const stateOptions = uniqueStates.map(state => ({
            value: state,
            label: state
          }));
          
          setStates(stateOptions);
        } catch (err) {
          console.error('Failed to load states:', err);
          setStates([]);
        } finally {
          setIsLoadingStates(false);
        }
      };

      loadStates();
    } else {
      setStates([]);
    }
  }, [formData.country, worldCitiesData]);

  // Check if we're editing an existing employee
  useEffect(() => {
    if (location?.state?.employee) {
      const employee = location.state.employee;
      setIsEditing(true);
      setOriginalData(employee);
      setFormData({
        name: employee.name || employee.fullName || '',
        country: employee.country || '',
        state: employee.state || '',
        address: employee.address || '',
        role: employee.role || '',
        department: employee.department || '',
        gradeLevel: employee.gradeLevel || ''
      });
    }
  }, [location]);

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.department) {
      newErrors.department = 'Department is required';
    }
    
    if (!formData.role) {
      newErrors.role = 'Job role is required';
    }
    
    if (!formData.country) {
      newErrors.country = 'Country is required';
    }
    
    if (!formData.state?.trim()) {
      newErrors.state = 'State/Province is required';
    }
    
    if (!formData.gradeLevel) {
      newErrors.gradeLevel = 'Grade level is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const hasChanges = () => {
    if (!isEditing) return Object.values(formData).some(value => value);
    
    return Object.keys(formData).some(key => {
      const originalValue = originalData[key];
      const currentValue = formData[key];
      return originalValue !== currentValue;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (isEditing) {
        // Update existing employee
        updateEmployee(originalData.id, formData);
        success('Employee information updated successfully');
      } else {
        // Create new employee
        addEmployee(formData);
        success('New employee created successfully');
      }
      
      // Navigate back to dashboard
      setTimeout(() => {
        navigate('/employee-directory-dashboard');
      }, 1000);
      
    } catch (err) {
      error('Failed to save employee information. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    if (hasChanges()) {
      const shouldLeave = await confirm({
        title: 'Unsaved Changes',
        message: 'You have unsaved changes. Are you sure you want to leave?',
        confirmText: 'Leave',
        cancelText: 'Stay',
        type: 'warning'
      });

      if (!shouldLeave) return;
    }

    navigate('/employee-directory-dashboard');
  };

  const handleDelete = async () => {
    const shouldDelete = await confirm({
      title: 'Delete Employee',
      message: `Are you sure you want to delete ${formData?.name}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      type: 'destructive',
      details: 'All employee data will be permanently removed.'
    });

    if (!shouldDelete) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Delete employee using context
      deleteEmployee(originalData.id);
      success('Employee deleted successfully');
      
      setTimeout(() => {
        navigate('/employee-directory-dashboard');
      }, 1000);
      
    } catch (err) {
      error('Failed to delete employee. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const customBreadcrumbs = [
    { label: 'Dashboard', path: '/employee-directory-dashboard', isActive: false },
    { label: isEditing ? 'Edit Employee' : 'Add Employee', path: '/add-edit-employee-form', isActive: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className={`pt-16 transition-all duration-200 ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      }`}>
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <Breadcrumbs customBreadcrumbs={customBreadcrumbs} />
            
            {/* Form Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">
                    {isEditing ? 'Edit Employee' : 'Add New Employee'}
                  </h1>
                  <p className="text-muted-foreground mt-2">
                    {isEditing ? `Update information for ${formData?.name}` : 'Create a new employee record'}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancel}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </Button>
              </div>
            </div>

            {/* Form */}
            <div className="bg-card rounded-lg shadow-elevation-1 p-6">
              <div className="space-y-6">
                {/* Name */}
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="Enter employee's full name"
                  value={formData?.name || ''}
                  onChange={(e) => handleFieldChange('name', e?.target?.value)}
                  error={errors?.name}
                  required
                  className="border border-border"
                />

                {/* Department and Role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Department"
                    placeholder="Select department"
                    options={departmentOptions}
                    value={formData?.department || ''}
                    onChange={(value) => handleFieldChange('department', value)}
                    error={errors?.department}
                    required
                    searchable
                  />

                  <Select
                    label="Job Role"
                    placeholder="Select job role"
                    options={roleOptions}
                    value={formData?.role || ''}
                    onChange={(value) => handleFieldChange('role', value)}
                    error={errors?.role}
                    required
                    searchable
                  />
                </div>

                {/* Grade Level */}
                <Select
                  label="Grade Level"
                  placeholder="Select grade level"
                  options={gradeLevels?.map(level => ({
                    value: level?.id,
                    label: `LVL${level?.id}`,
                    description: level?.description
                  }))}
                  value={formData?.gradeLevel || ''}
                  onChange={(value) => handleFieldChange('gradeLevel', value)}
                  error={errors?.gradeLevel}
                  description="Assign employee to a specific grade level"
                />

                {/* Country and State */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Country"
                    placeholder="Select country"
                    options={countries}
                    value={formData?.country || ''}
                    onChange={(value) => {
                      handleFieldChange('country', value);
                      handleFieldChange('state', ''); // Clear state when country changes
                    }}
                    error={errors?.country}
                    required
                    searchable
                    loading={isLoadingCountries}
                  />

                  <Select
                    label="State/Province"
                    placeholder="Select state/province"
                    options={states}
                    value={formData?.state || ''}
                    onChange={(value) => handleFieldChange('state', value)}
                    error={errors?.state}
                    required
                    searchable
                    loading={isLoadingStates}
                  />
                </div>

                {/* Address */}
                <Input
                  label="Address"
                  type="text"
                  placeholder="Enter full address"
                  value={formData?.address || ''}
                  onChange={(e) => handleFieldChange('address', e?.target?.value)}
                  error={errors?.address}
                  className="border border-border"
                />

                {/* Form Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div className="flex items-center space-x-3">
                    {isEditing && (
                      <Button
                        variant="destructive"
                        onClick={handleDelete}
                        loading={isLoading}
                        iconName="Trash2"
                        iconPosition="left"
                      >
                        Delete Employee
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={handleCancel}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                    
                    <Button
                      onClick={handleSubmit}
                      loading={isLoading}
                      disabled={!hasChanges()}
                      iconName="Save"
                      iconPosition="left"
                    >
                      {isEditing ? 'Update Employee' : 'Create Employee'}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddEditEmployeeForm;