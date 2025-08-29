import React from 'react';
import Input from '../../../components/ui/Input';

const PersonalInfoSection = ({ 
  formData, 
  errors, 
  onChange, 
  isEditing = false 
}) => {
  const handleInputChange = (field) => (e) => {
    onChange(field, e?.target?.value);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Personal Information
        </h3>
        <p className="text-sm text-muted-foreground">
          Basic employee details and contact information
        </p>
      </div>
      <div className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          placeholder="Enter employee's full name"
          value={formData?.fullName || ''}
          onChange={handleInputChange('fullName')}
          error={errors?.fullName}
          required
          className="w-full"
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="employee@company.com"
          value={formData?.email || ''}
          onChange={handleInputChange('email')}
          error={errors?.email}
          required
          description="Primary work email address"
          className="w-full"
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={formData?.phone || ''}
          onChange={handleInputChange('phone')}
          error={errors?.phone}
          required
          className="w-full"
        />

        <Input
          label="Employee ID"
          type="text"
          placeholder="EMP001"
          value={formData?.employeeId || ''}
          onChange={handleInputChange('employeeId')}
          error={errors?.employeeId}
          required
          disabled={isEditing}
          description={isEditing ? "Employee ID cannot be changed" : "Unique identifier for the employee"}
          className="w-full"
        />

        <Input
          label="Date of Birth"
          type="date"
          value={formData?.dateOfBirth || ''}
          onChange={handleInputChange('dateOfBirth')}
          error={errors?.dateOfBirth}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default PersonalInfoSection;