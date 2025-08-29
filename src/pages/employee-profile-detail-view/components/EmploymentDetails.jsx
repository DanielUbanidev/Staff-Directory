import React from 'react';
import Icon from '../../../components/AppIcon';
import { getGradeLevelBadge } from '../../../utils/gradeLevelColors.jsx';

const EmploymentDetails = ({ employee }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Briefcase" size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Employment Details</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Job Title */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Icon name="User" size={16} className="text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Job Title</p>
          </div>
          <p className="text-sm text-muted-foreground pl-6">{employee?.role || 'Not specified'}</p>
        </div>

        {/* Department */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Icon name="Building2" size={16} className="text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Department</p>
          </div>
          <p className="text-sm text-muted-foreground pl-6">{employee?.department || 'Not specified'}</p>
        </div>

        {/* Grade Level */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Icon name="Award" size={16} className="text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Grade Level</p>
          </div>
          <div className="pl-6">
            {getGradeLevelBadge(employee?.gradeLevel, employee?.gradeLevels || [])}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmploymentDetails;