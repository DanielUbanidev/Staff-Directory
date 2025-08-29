import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useNotification } from '../../../components/ui/NotificationToast';

const QuickActions = ({ selectedEmployees, onBulkDelete, totalEmployees }) => {
  const navigate = useNavigate();
  const { success, info } = useNotification();



  const handleBulkDelete = () => {
    if (selectedEmployees?.length === 0) {
      info('Please select employees to delete');
      return;
    }
    onBulkDelete();
  };

  const actionItems = [
    {
      title: 'Add New Employee',
      description: 'Create a new employee record',
      icon: 'UserPlus',
      color: 'bg-primary text-primary-foreground',
      action: () => navigate('/add-edit-employee-form'),
      primary: true
    },
    {
      title: 'Manage Grade Levels',
      description: 'Configure employee grade levels',
      icon: 'GraduationCap',
      color: 'bg-accent text-accent-foreground',
      action: () => navigate('/grade-level-management')
    },

  ];

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Zap" size={20} />
          <span>Quick Actions</span>
        </h2>
        
        <div className="space-y-3">
          {actionItems?.map((item, index) => (
            <Button
              key={index}
              variant={item?.primary ? 'default' : 'outline'}
              fullWidth
              onClick={item?.action}
              iconName={item?.icon}
              iconPosition="left"
              className="justify-start h-auto p-4"
            >
              <div className="text-left">
                <div className="font-medium">{item?.title}</div>
                <div className="text-sm opacity-80">{item?.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </div>
      {/* Statistics */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="BarChart3" size={20} />
          <span>Statistics</span>
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Employees</span>
            <span className="font-semibold text-foreground">{totalEmployees}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Selected</span>
            <span className="font-semibold text-primary">{selectedEmployees?.length}</span>
          </div>
          
          <div className="pt-2 border-t border-border">
            <div className="text-xs text-muted-foreground mb-2">Last Updated</div>
            <div className="text-sm text-foreground">
              {new Date()?.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Bulk Actions */}
      {selectedEmployees?.length > 0 && (
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} />
            <span>Bulk Actions</span>
          </h2>
          
          <div className="space-y-3">
            <div className="text-sm text-muted-foreground mb-3">
              {selectedEmployees?.length} employee{selectedEmployees?.length !== 1 ? 's' : ''} selected
            </div>
            
            <Button
              variant="outline"
              fullWidth
              onClick={handleBulkDelete}
              iconName="Trash2"
              iconPosition="left"
              className="justify-start text-error hover:text-error"
            >
              Delete Selected
            </Button>
            
            <Button
              variant="outline"
              fullWidth
              onClick={handleExportData}
              iconName="Download"
              iconPosition="left"
              className="justify-start"
            >
              Export Selected
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickActions;