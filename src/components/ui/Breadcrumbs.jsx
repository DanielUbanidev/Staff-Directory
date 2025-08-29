import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumbs = ({ customBreadcrumbs = null }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const routeMap = {
    '/employee-directory-dashboard': { label: 'Dashboard', parent: null },
    '/add-edit-employee-form': { label: 'Add Employee', parent: '/employee-directory-dashboard' },
    '/employee-profile-detail-view': { label: 'Employee Profile', parent: '/employee-directory-dashboard' },
    '/grade-level-management': { label: 'Grade Levels', parent: null },

  };

  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const currentPath = location?.pathname;
    const currentRoute = routeMap?.[currentPath];
    
    if (!currentRoute) {
      return [{ label: 'Dashboard', path: '/employee-directory-dashboard', isActive: false }];
    }

    const breadcrumbs = [];
    
    // Add parent breadcrumb if exists
    if (currentRoute?.parent) {
      const parentRoute = routeMap?.[currentRoute?.parent];
      if (parentRoute) {
        breadcrumbs?.push({
          label: parentRoute?.label,
          path: currentRoute?.parent,
          isActive: false
        });
      }
    }
    
    // Add current breadcrumb
    breadcrumbs?.push({
      label: currentRoute?.label,
      path: currentPath,
      isActive: true
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  const handleNavigation = (path) => {
    if (path && !breadcrumbs?.find(b => b?.path === path)?.isActive) {
      navigate(path);
    }
  };

  if (breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((breadcrumb, index) => (
          <li key={breadcrumb?.path || index} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="text-muted-foreground/60" />
            )}
            {breadcrumb?.isActive ? (
              <span className="font-medium text-foreground" aria-current="page">
                {breadcrumb?.label}
              </span>
            ) : (
              <button
                onClick={() => handleNavigation(breadcrumb?.path)}
                className="hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm px-1 py-0.5"
              >
                {breadcrumb?.label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;