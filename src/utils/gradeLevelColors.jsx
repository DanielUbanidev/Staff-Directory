import React from 'react';

// Centralized grade level color definitions
export const getGradeLevelColors = (gradeLevel) => {
  // Normalize grade level to uppercase for consistent color mapping
  const normalizedGrade = gradeLevel?.toUpperCase?.() || gradeLevel;
  
  const colors = {
    'LVL1': {
      background: 'bg-blue-100',
      text: 'text-blue-800',
      border: 'border-blue-200',
      full: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    'LVL2': {
      background: 'bg-green-100',
      text: 'text-green-800',
      border: 'border-green-200',
      full: 'bg-green-100 text-green-800 border-green-200'
    },
    'LVL3': {
      background: 'bg-purple-100',
      text: 'text-purple-800',
      border: 'border-purple-200',
      full: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    'LVL4': {
      background: 'bg-orange-100',
      text: 'text-orange-800',
      border: 'border-orange-200',
      full: 'bg-orange-100 text-orange-800 border-orange-200'
    },
    'LVL5': {
      background: 'bg-red-100',
      text: 'text-red-800',
      border: 'border-red-200',
      full: 'bg-red-100 text-red-800 border-red-200'
    },
    'LVL6': {
      background: 'bg-indigo-100',
      text: 'text-indigo-800',
      border: 'border-indigo-200',
      full: 'bg-indigo-100 text-indigo-800 border-indigo-200'
    },
    'LVL0': {
      background: 'bg-purple-100',
      text: 'text-purple-800',
      border: 'border-purple-200',
      full: 'bg-purple-100 text-purple-800 border-purple-200'
    }
  };

  return colors[normalizedGrade] || {
    background: 'bg-gray-100',
    text: 'text-gray-800',
    border: 'border-gray-200',
    full: 'bg-gray-100 text-gray-800 border-gray-200'
  };
};

// Enhanced badge function that maps IDs to display names and uses context colors
export const getGradeLevelBadge = (gradeLevel, gradeLevels = []) => {
  // If we have grade levels data, try to find the matching one
  if (gradeLevels && gradeLevels.length > 0) {
    const level = gradeLevels.find(l => l.id === gradeLevel);
    if (level) {
      // Use the color from the context and create a proper badge
      const baseColor = level.color;
      
      // Map the base color to appropriate text and border colors
      const colorMap = {
        'bg-success': 'bg-success text-success-foreground border-success',
        'bg-primary': 'bg-primary text-primary-foreground border-primary',
        'bg-warning': 'bg-warning text-warning-foreground border-warning',
        'bg-error': 'bg-error text-error-foreground border-error',
        'bg-purple-600': 'bg-purple-600 text-white border-purple-700'
      };
      
      const badgeClasses = colorMap[baseColor] || 'bg-gray-100 text-gray-800 border-gray-200';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${badgeClasses}`}>
          {level.name}
        </span>
      );
    }
  }
  
  // Fallback: try to format the grade level if it's a number
  if (typeof gradeLevel === 'string' && /^\d+$/.test(gradeLevel)) {
    const formattedLevel = `LVL${gradeLevel}`;
    const colors = getGradeLevelColors(formattedLevel);
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors.full}`}>
        {formattedLevel}
      </span>
    );
  }
  
  // Default fallback
  const colors = getGradeLevelColors(gradeLevel);
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors.full}`}>
      {gradeLevel || 'Unknown'}
    </span>
  );
};

// For components that need just the color classes
export const getGradeLevelColorClasses = (gradeLevel) => {
  const colors = getGradeLevelColors(gradeLevel);
  return colors.full;
};
