import React from 'react';
import Icon from '../../../components/AppIcon';

const GradeLevelStats = ({ gradeLevels, employees }) => {
  const totalLevels = gradeLevels?.length;
  const activeLevels = gradeLevels?.filter(level => level?.isActive !== false)?.length;
  const totalEmployees = employees?.length;
  const assignedEmployees = employees?.filter(emp => emp?.gradeLevel)?.length;
  const unassignedEmployees = totalEmployees - assignedEmployees;

  const stats = [
    {
      label: 'Total Grade Levels',
      value: totalLevels,
      icon: 'GraduationCap',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Active Levels',
      value: activeLevels,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Assigned Employees',
      value: assignedEmployees,
      icon: 'Users',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Unassigned Employees',
      value: unassignedEmployees,
      icon: 'UserX',
      color: unassignedEmployees > 0 ? 'text-warning' : 'text-muted-foreground',
      bgColor: unassignedEmployees > 0 ? 'bg-warning/10' : 'bg-muted/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card border rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-md flex items-center justify-center ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-2xl font-semibold text-foreground">
                {stat?.value}
              </div>
              <div className="text-sm text-muted-foreground truncate">
                {stat?.label}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GradeLevelStats;