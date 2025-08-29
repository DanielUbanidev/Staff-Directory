import React from 'react';
import Icon from '../../../components/AppIcon';

const FormHeader = ({ 
  isEditing = false, 
  employeeName = '',
  onClose 
}) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
          <Icon 
            name={isEditing ? "UserCog" : "UserPlus"} 
            size={24} 
            color="white" 
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {isEditing ? `Edit Employee` : 'Add New Employee'}
          </h1>
          {isEditing && employeeName && (
            <p className="text-sm text-muted-foreground mt-1">
              Editing details for {employeeName}
            </p>
          )}
          {!isEditing && (
            <p className="text-sm text-muted-foreground mt-1">
              Create a new employee record with complete information
            </p>
          )}
        </div>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="p-2 hover:bg-muted rounded-md transition-colors"
          aria-label="Close form"
        >
          <Icon name="X" size={20} />
        </button>
      )}
    </div>
  );
};

export default FormHeader;