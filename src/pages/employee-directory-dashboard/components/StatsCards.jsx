import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsCards = ({ employees, gradeLevels }) => {
  const totalEmployees = employees?.length;
  
  const departmentStats = employees?.reduce((acc, emp) => {
    acc[emp.department] = (acc?.[emp?.department] || 0) + 1;
    return acc;
  }, {});
  
  const gradeLevelStats = employees?.reduce((acc, emp) => {
    acc[emp.gradeLevel] = (acc?.[emp?.gradeLevel] || 0) + 1;
    return acc;
  }, {});

  const totalDepartments = Object.keys(departmentStats)?.length;
  const totalGradeLevels = gradeLevels?.length;

  const stats = [
    {
      title: 'Total Employees',
      value: totalEmployees,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Departments',
      value: totalDepartments,
      icon: 'Building',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      change: '+2',
      changeType: 'positive'
    },
    {
      title: 'Grade Levels',
      value: totalGradeLevels,
      icon: 'GraduationCap',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      change: 'Stable',
      changeType: 'neutral'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6 hover:shadow-elevation-2 transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{stat?.title}</p>
              <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
              <div className="flex items-center mt-2">
                <span className={`text-xs font-medium ${
                  stat?.changeType === 'positive' ? 'text-success' : 
                  stat?.changeType === 'negative'? 'text-error' : 'text-muted-foreground'
                }`}>
                  {stat?.change}
                </span>
                <span className="text-xs text-muted-foreground ml-1">vs last month</span>
              </div>
            </div>
            <div className={`w-12 h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;