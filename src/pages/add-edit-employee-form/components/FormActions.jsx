import React from 'react';
import Button from '../../../components/ui/Button';


const FormActions = ({ 
  isEditing = false,
  isLoading = false,
  onSave,
  onCancel,
  onDelete,
  hasChanges = false
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
      {/* Left side - Delete button (only when editing) */}
      <div className="flex-1">
        {isEditing && (
          <Button
            variant="destructive"
            onClick={onDelete}
            disabled={isLoading}
            iconName="Trash2"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            Delete Employee
          </Button>
        )}
      </div>

      {/* Right side - Save and Cancel buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="w-full sm:w-auto order-2 sm:order-1"
        >
          Cancel
        </Button>
        
        <Button
          variant="default"
          onClick={onSave}
          loading={isLoading}
          disabled={!hasChanges && isEditing}
          iconName="Save"
          iconPosition="left"
          className="w-full sm:w-auto order-1 sm:order-2"
        >
          {isEditing ? 'Update Employee' : 'Create Employee'}
        </Button>
      </div>
    </div>
  );
};

export default FormActions;