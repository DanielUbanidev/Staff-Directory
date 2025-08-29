import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useConfirmation } from '../../../components/ui/ConfirmationDialog';
import { useNotification } from '../../../components/ui/NotificationToast';

const GradeLevelList = ({ 
  gradeLevels, 
  onEdit, 
  onDelete, 
  onReorder, 
  selectedLevel,
  onSelect 
}) => {
  const { confirm } = useConfirmation();
  const { success, error } = useNotification();
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverItem, setDragOverItem] = useState(null);

  const handleDelete = async (level) => {
    const employeeCount = level?.employeeCount || 0;
    
    if (employeeCount > 0) {
      const confirmed = await confirm({
        title: 'Cannot Delete Grade Level',
        message: `This grade level has ${employeeCount} employee(s) assigned. Please reassign employees before deleting.`,
        type: 'warning',
        confirmText: 'Understood',
        cancelText: '',
      });
      return;
    }

    const confirmed = await confirm({
      title: 'Delete Grade Level',
      message: `Are you sure you want to delete "${level?.name}"? This action cannot be undone.`,
      type: 'destructive',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    });

    if (confirmed) {
      onDelete(level?.id);
      success(`Grade level "${level?.name}" deleted successfully`);
    }
  };

  const handleDragStart = (e, level) => {
    setDraggedItem(level);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, level) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverItem(level);
  };

  const handleDragLeave = () => {
    setDragOverItem(null);
  };

  const handleDrop = (e, targetLevel) => {
    e?.preventDefault();
    
    if (draggedItem && draggedItem?.id !== targetLevel?.id) {
      onReorder(draggedItem?.id, targetLevel?.id);
      success('Grade levels reordered successfully');
    }
    
    setDraggedItem(null);
    setDragOverItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverItem(null);
  };

  if (gradeLevels?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="GraduationCap" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No Grade Levels</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Create your first grade level to start organizing employees
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {gradeLevels?.map((level) => (
        <div
          key={level?.id}
          draggable
          onDragStart={(e) => handleDragStart(e, level)}
          onDragOver={(e) => handleDragOver(e, level)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, level)}
          onDragEnd={handleDragEnd}
          className={`
            bg-card border rounded-lg p-4 cursor-move transition-all duration-200
            ${selectedLevel?.id === level?.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}
            ${dragOverItem?.id === level?.id ? 'border-primary bg-primary/10' : ''}
            ${draggedItem?.id === level?.id ? 'opacity-50' : ''}
          `}
          onClick={() => onSelect(level)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <Icon name="GripVertical" size={16} className="text-muted-foreground" />
                <div className={`
                  w-3 h-3 rounded-full flex-shrink-0
                  ${level?.color || 'bg-primary'}
                `} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h4 className="font-medium text-foreground truncate">
                    {level?.name}
                  </h4>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                    {level?.employeeCount || 0} employees
                  </span>
                </div>
                {level?.description && (
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    {level?.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-1 ml-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e?.stopPropagation();
                  onEdit(level);
                }}
                className="h-8 w-8 p-0"
              >
                <Icon name="Edit2" size={14} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e?.stopPropagation();
                  handleDelete(level);
                }}
                className="h-8 w-8 p-0 text-error hover:text-error hover:bg-error/10"
              >
                <Icon name="Trash2" size={14} />
              </Button>
            </div>
          </div>

          {level?.permissions && level?.permissions?.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex flex-wrap gap-1">
                {level?.permissions?.slice(0, 3)?.map((permission, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded text-xs bg-accent/10 text-accent"
                  >
                    {permission}
                  </span>
                ))}
                {level?.permissions?.length > 3 && (
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
                    +{level?.permissions?.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default GradeLevelList;