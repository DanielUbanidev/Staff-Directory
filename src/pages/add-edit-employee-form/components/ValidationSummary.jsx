import React from 'react';
import Icon from '../../../components/AppIcon';

const ValidationSummary = ({ errors = {}, isVisible = false }) => {
  const errorMessages = Object.values(errors)?.filter(Boolean);
  
  if (!isVisible || errorMessages?.length === 0) {
    return null;
  }

  return (
    <div className="bg-error/10 border border-error/20 rounded-md p-4 mb-6">
      <div className="flex items-start space-x-3">
        <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className="text-sm font-medium text-error mb-2">
            Please fix the following errors:
          </h4>
          <ul className="text-sm text-error/80 space-y-1">
            {errorMessages?.map((error, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="w-1 h-1 bg-error rounded-full flex-shrink-0 mt-2"></span>
                <span>{error}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ValidationSummary;