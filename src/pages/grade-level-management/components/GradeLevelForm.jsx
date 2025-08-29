import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import { useNotification } from '../../../components/ui/NotificationToast';

const GradeLevelForm = ({ 
  level = null, 
  onSave, 
  onCancel, 
  isEditing = false 
}) => {
  const { success, error } = useNotification();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'bg-primary',
    salaryRange: {
      min: '',
      max: ''
    },
    permissions: [],
    isActive: true
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const colorOptions = [
    { value: 'bg-primary', label: 'Blue', color: '#1e40af' },
    { value: 'bg-success', label: 'Green', color: '#059669' },
    { value: 'bg-warning', label: 'Orange', color: '#d97706' },
    { value: 'bg-error', label: 'Red', color: '#dc2626' },
    { value: 'bg-purple-600', label: 'Purple', color: '#9333ea' },
    { value: 'bg-pink-600', label: 'Pink', color: '#db2777' },
    { value: 'bg-indigo-600', label: 'Indigo', color: '#4f46e5' },
    { value: 'bg-teal-600', label: 'Teal', color: '#0d9488' }
  ];

  const permissionOptions = [
    { value: 'view_employees', label: 'View Employees' },
    { value: 'edit_employees', label: 'Edit Employees' },
    { value: 'delete_employees', label: 'Delete Employees' },
    { value: 'manage_grades', label: 'Manage Grade Levels' },
    { value: 'view_reports', label: 'View Reports' },
    { value: 'export_data', label: 'Export Data' },
    { value: 'import_data', label: 'Import Data' },
    { value: 'admin_access', label: 'Admin Access' }
  ];

  useEffect(() => {
    if (level) {
      setFormData({
        name: level?.name || '',
        description: level?.description || '',
        color: level?.color || 'bg-primary',
        salaryRange: {
          min: level?.salaryRange?.min || '',
          max: level?.salaryRange?.max || ''
        },
        permissions: level?.permissions || [],
        isActive: level?.isActive !== undefined ? level?.isActive : true
      });
    }
  }, [level]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Grade level name is required';
    } else if (formData?.name?.trim()?.length < 2) {
      newErrors.name = 'Grade level name must be at least 2 characters';
    }

    if (formData?.salaryRange?.min && formData?.salaryRange?.max) {
      const min = parseFloat(formData?.salaryRange?.min);
      const max = parseFloat(formData?.salaryRange?.max);
      if (min >= max) {
        newErrors.salaryRange = 'Maximum salary must be greater than minimum salary';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSalaryRangeChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      salaryRange: {
        ...prev?.salaryRange,
        [field]: value
      }
    }));
    
    if (errors?.salaryRange) {
      setErrors(prev => ({
        ...prev,
        salaryRange: ''
      }));
    }
  };

  const handlePermissionChange = (permission, checked) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked
        ? [...prev?.permissions, permission]
        : prev?.permissions?.filter(p => p !== permission)
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      error('Please fix the errors before submitting');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const levelData = {
        ...formData,
        name: formData?.name?.trim(),
        description: formData?.description?.trim(),
        id: level?.id || Date.now()?.toString(),
        createdAt: level?.createdAt || new Date()?.toISOString(),
        updatedAt: new Date()?.toISOString()
      };

      await onSave(levelData);
      success(isEditing ? 'Grade level updated successfully' : 'Grade level created successfully');
      
      if (!isEditing) {
        setFormData({
          name: '',
          description: '',
          color: 'bg-primary',
          salaryRange: { min: '', max: '' },
          permissions: [],
          isActive: true
        });
      }
    } catch (err) {
      error('Failed to save grade level. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (level) {
      setFormData({
        name: level?.name || '',
        description: level?.description || '',
        color: level?.color || 'bg-primary',
        salaryRange: {
          min: level?.salaryRange?.min || '',
          max: level?.salaryRange?.max || ''
        },
        permissions: level?.permissions || [],
        isActive: level?.isActive !== undefined ? level?.isActive : true
      });
    } else {
      setFormData({
        name: '',
        description: '',
        color: 'bg-primary',
        salaryRange: { min: '', max: '' },
        permissions: [],
        isActive: true
      });
    }
    setErrors({});
  };

  return (
    <div className="bg-card border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${formData?.color}`} />
          <h2 className="text-lg font-semibold text-foreground">
            {isEditing ? 'Edit Grade Level' : 'Create New Grade Level'}
          </h2>
        </div>
        {onCancel && (
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <Icon name="X" size={16} />
          </Button>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Basic Information</h3>
          
          <Input
            label="Grade Level Name"
            type="text"
            placeholder="e.g., LVL1, Senior Developer, Manager"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            required
          />

          <Input
            label="Description"
            type="text"
            placeholder="Brief description of this grade level"
            value={formData?.description}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
            description="Optional description to help identify this grade level"
          />

          <Select
            label="Color Theme"
            options={colorOptions?.map(option => ({
              ...option,
              label: (
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${option?.value}`} />
                  <span>{option?.label}</span>
                </div>
              )
            }))}
            value={formData?.color}
            onChange={(value) => handleInputChange('color', value)}
          />
        </div>

        {/* Salary Range */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Salary Range (Optional)</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Minimum Salary"
              type="number"
              placeholder="50000"
              value={formData?.salaryRange?.min}
              onChange={(e) => handleSalaryRangeChange('min', e?.target?.value)}
              description="USD per year"
            />
            
            <Input
              label="Maximum Salary"
              type="number"
              placeholder="80000"
              value={formData?.salaryRange?.max}
              onChange={(e) => handleSalaryRangeChange('max', e?.target?.value)}
              error={errors?.salaryRange}
              description="USD per year"
            />
          </div>
        </div>

        {/* Permissions */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Permissions</h3>
          <p className="text-sm text-muted-foreground">
            Select the permissions associated with this grade level
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {permissionOptions?.map((permission) => (
              <Checkbox
                key={permission?.value}
                label={permission?.label}
                checked={formData?.permissions?.includes(permission?.value)}
                onChange={(e) => handlePermissionChange(permission?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Status</h3>
          
          <Checkbox
            label="Active Grade Level"
            description="Inactive grade levels cannot be assigned to new employees"
            checked={formData?.isActive}
            onChange={(e) => handleInputChange('isActive', e?.target?.checked)}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Reset
          </Button>
          
          {onCancel && (
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          )}
          
          <Button
            type="submit"
            loading={isSubmitting}
            iconName={isEditing ? "Save" : "Plus"}
            iconPosition="left"
          >
            {isEditing ? 'Update Grade Level' : 'Create Grade Level'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default GradeLevelForm;