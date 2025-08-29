import React from 'react';

import Button from '../../../components/ui/Button';

const NavigationControls = ({ 
  currentEmployee, 
  allEmployees, 
  onNavigateToEmployee, 
  onBackToDashboard 
}) => {
  const currentIndex = allEmployees?.findIndex(emp => emp?.id === currentEmployee?.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < allEmployees?.length - 1;

  const handlePrevious = () => {
    if (hasPrevious) {
      const previousEmployee = allEmployees?.[currentIndex - 1];
      onNavigateToEmployee(previousEmployee?.id);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      const nextEmployee = allEmployees?.[currentIndex + 1];
      onNavigateToEmployee(nextEmployee?.id);
    }
  };

  
};

export default NavigationControls;