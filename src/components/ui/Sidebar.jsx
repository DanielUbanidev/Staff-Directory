import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Sidebar = ({ isCollapsed = false, isOpen = false, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationSections = [
    {
      title: 'Dashboard',
      items: [
        { 
          label: 'Employee Directory', 
          path: '/employee-directory-dashboard', 
          icon: 'LayoutDashboard'
        },
      ]
    },
    {
      title: 'Employees',
      items: [
        { 
          label: 'Add New Employee', 
          path: '/add-edit-employee-form', 
          icon: 'UserPlus'
        },
        { 
          label: 'Profile Detail View', 
          path: '/employee-profile-detail-view', 
          icon: 'User'
        },
      ]
    },
    {
      title: 'Administration',
      items: [
        { 
          label: 'Grade Level Management', 
          path: '/grade-level-management', 
          icon: 'GraduationCap'
        },

      ]
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const isActivePath = (path) => location?.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-999 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] bg-card border-r border-border z-999
        transition-transform duration-200 ease-out
        ${isCollapsed ? 'w-16' : 'w-60'}
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Navigation Content */}
          <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
            {navigationSections?.map((section) => (
              <div key={section?.title} className="space-y-2">
                {!isCollapsed && (
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
                    {section?.title}
                  </h3>
                )}
                
                <div className="space-y-1">
                  {section?.items?.map((item) => (
                    <button
                      key={item?.path}
                      onClick={() => handleNavigation(item?.path)}
                      className={`
                        flex items-center w-full px-2 py-2 rounded-md text-sm font-medium transition-colors group
                        ${isActivePath(item?.path)
                          ? 'bg-primary text-white'
                          : 'text-muted-foreground'
                        }
                        ${isCollapsed ? 'justify-center' : 'justify-start space-x-3'}
                      `}
                      title={isCollapsed ? item?.label : ''}
                    >
                      <Icon 
                        name={item?.icon} 
                        size={18} 
                        className={`flex-shrink-0 ${isActivePath(item?.path) ? 'text-white' : ''}`}
                      />
                      {!isCollapsed && (
                        <div className="flex-1 text-left">
                          <div className="font-medium">{item?.label}</div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-border">
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="User" size={16} />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">Admin User</div>
                  <div className="text-xs text-muted-foreground truncate">admin@staffdirectory.com</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;