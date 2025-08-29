import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import { useConfirmation } from '../../../components/ui/ConfirmationDialog';
import { useNotification } from '../../../components/ui/NotificationToast';

const BulkOperationsPanel = ({ 
  employees, 
  gradeLevels, 
  onBulkAssign, 
  isVisible = false,
  onClose 
}) => {
  const { confirm } = useConfirmation();
  const { success, error } = useNotification();
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [targetGradeLevel, setTargetGradeLevel] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleEmployeeSelection = (employeeId, checked) => {
    setSelectedEmployees(prev => 
      checked 
        ? [...prev, employeeId]
        : prev.filter(id => id !== employeeId)
    );
  };

  const handleSelectAll = (checked) => {
    setSelectedEmployees(checked ? employees.map(emp => emp.id) : []);
  };

  const handleBulkAssign = async () => {
    if (selectedEmployees.length === 0) {
      error('Please select at least one employee');
      return;
    }

    if (!targetGradeLevel) {
      error('Please select a target grade level');
      return;
    }

    const targetLevel = gradeLevels.find(level => level.id === targetGradeLevel);
    const selectedCount = selectedEmployees.length;

    const confirmed = await confirm({
      title: 'Bulk Grade Level Assignment',
      message: `Are you sure you want to assign ${selectedCount} employee(s) to "${targetLevel?.name}"?`,
      type: 'default',
      confirmText: 'Assign',
      cancelText: 'Cancel',
      details: `This will update the grade level for all selected employees. This action can be undone by individual employee editing.`
    });

    if (!confirmed) return;

    setIsProcessing(true);
    
    try {
      await onBulkAssign(selectedEmployees, targetGradeLevel);
      success(`Successfully assigned ${selectedCount} employee(s) to "${targetLevel?.name}"`);
      setSelectedEmployees([]);
      setTargetGradeLevel('');
    } catch (err) {
      error('Failed to assign grade levels. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setSelectedEmployees([]);
    setTargetGradeLevel('');
  };

  if (!isVisible) return null;

  const gradeOptions = gradeLevels.filter(level => level.isActive !== false).map(level => ({
      value: level.id,
      label: `LVL${level.id}`,
      description: `${level.employeeCount || 0} employees`
    }));

  return (
    <div className="fixed inset-0 bg-black/50 z-1000 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevation-3 border max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <Icon name="Users" size={18} color="white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Bulk Grade Level Assignment</h2>
              <p className="text-sm text-muted-foreground">
                Assign multiple employees to a grade level at once
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <Icon name="X" size={16} />
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row h-[calc(90vh-120px)]">
          {/* Employee Selection Panel */}
          <div className="flex-1 p-6 border-r border-border overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-foreground">
                Select Employees ({selectedEmployees.length} selected)
              </h3>
              <Checkbox
                label="Select All"
                checked={selectedEmployees.length === employees.length && employees.length > 0}
                indeterminate={selectedEmployees.length > 0 && selectedEmployees.length < employees.length}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
            </div>

            <div className="space-y-2">
              {employees.length === 0 ? (
                <div className="text-center py-8">
                  <Icon name="Users" size={32} className="text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No employees available</p>
                </div>
              ) : (
                employees.map((employee) => (
                  <div
                    key={employee.id}
                    className="flex items-center space-x-3 p-3 rounded-md border border-border hover:bg-muted/50 transition-colors"
                  >
                    <Checkbox
                      checked={selectedEmployees.includes(employee.id)}
                      onChange={(e) => handleEmployeeSelection(employee.id, e.target.checked)}
                    />
                    
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-medium text-muted-foreground">
                        {employee.name?.charAt(0)?.toUpperCase() || 'N'}
                      </span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-foreground truncate">
                        {employee.name}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {employee.role} • {employee.department}
                      </div>
                      {employee.gradeLevel && (
                        <div className="text-xs text-accent mt-1">
                          Current: LVL{employee.gradeLevel}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Assignment Panel */}
          <div className="w-full lg:w-80 p-6 bg-muted/20">
            <h3 className="text-sm font-medium text-foreground mb-4">Assignment Details</h3>
            
            <div className="space-y-4">
              <div className="bg-card p-4 rounded-md border">
                <div className="text-sm text-muted-foreground mb-2">Selected Employees</div>
                <div className="text-2xl font-semibold text-foreground">
                  {selectedEmployees.length}
                </div>
              </div>

              <Select
                label="Target Grade Level"
                placeholder="Choose grade level"
                options={gradeOptions}
                value={targetGradeLevel}
                onChange={setTargetGradeLevel}
                searchable
                required
              />

              {targetGradeLevel && (
                <div className="bg-card p-4 rounded-md border">
                  <div className="text-sm text-muted-foreground mb-2">Target Grade Level</div>
                  <div className="font-medium text-foreground">
                    {gradeLevels.find(level => level.id === targetGradeLevel)?.name}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Current: {gradeLevels.find(level => level.id === targetGradeLevel)?.employeeCount || 0} employees
                  </div>
                </div>
              )}

              <div className="pt-4 space-y-3">
                <Button
                  onClick={handleBulkAssign}
                  disabled={selectedEmployees.length === 0 || !targetGradeLevel}
                  loading={isProcessing}
                  fullWidth
                  iconName="UserCheck"
                  iconPosition="left"
                >
                  Assign Grade Level
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleReset}
                  disabled={isProcessing}
                  fullWidth
                >
                  Reset Selection
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkOperationsPanel;