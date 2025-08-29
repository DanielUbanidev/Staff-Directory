import React from 'react';
import Icon from '../../../components/AppIcon';


const MobileTabNavigation = ({ 
  activeTab, 
  onTabChange, 
  gradeLevelsCount = 0,
  hasUnsavedChanges = false 
}) => {
  const tabs = [
    {
      id: 'manage',
      label: 'Manage Levels',
      icon: 'List',
      badge: gradeLevelsCount > 0 ? gradeLevelsCount : null
    },
    {
      id: 'create',
      label: 'Create/Edit',
      icon: 'Plus',
      badge: hasUnsavedChanges ? '•' : null
    }
  ];

  return (
    <div className="lg:hidden bg-card border-b border-border">
      <div className="flex">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`
              flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-colors
              ${activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
            {tab?.badge && (
              <span className={`
                inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-xs font-medium
                ${activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
                }
              `}>
                {tab?.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileTabNavigation;