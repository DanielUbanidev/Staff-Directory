import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { getGradeLevelBadge } from '../../../utils/gradeLevelColors.jsx';

const EmployeeCard = ({ 
  employee, 
  onEdit, 
  onView, 
  onDelete, 
  isSelected, 
  onSelectionChange,
  gradeLevels
}) => {
  const handleSelectionChange = (checked) => {
    onSelectionChange(employee?.id, checked);
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${employee?.name}?`)) {
      onDelete(employee?.id);
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-4 hover:shadow-md transition-shadow ${
      isSelected ? 'ring-2 ring-primary' : ''
    }`}>
      {/* Header with selection and actions */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => handleSelectionChange(e?.target?.checked)}
            className="rounded border-border focus:ring-primary"
          />
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary">
              {employee?.name?.split(' ')?.map(n => n?.[0])?.join('')}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView(employee)}
            iconName="Eye"
            className="text-muted-foreground hover:text-foreground"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(employee)}
            iconName="Edit"
            className="text-muted-foreground hover:text-foreground"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            iconName="Trash2"
            className="text-muted-foreground hover:text-error"
          />
        </div>
      </div>

      {/* Employee Information */}
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-foreground mb-1">{employee?.name}</h3>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Building2" size={14} className="text-muted-foreground" />
            <span className="text-foreground">{employee?.department}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="User" size={14} className="text-muted-foreground" />
            <span className="text-foreground">{employee?.role}</span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <Icon name="MapPin" size={14} className="text-muted-foreground" />
            <span className="text-foreground">{employee?.country}</span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <Icon name="MapPin" size={14} className="text-muted-foreground" />
            <span className="text-foreground">{employee?.state}</span>
          </div>
        </div>

        {/* Grade Level Badge */}
        <div className="pt-2">
          {getGradeLevelBadge(employee?.gradeLevel, gradeLevels)}
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;