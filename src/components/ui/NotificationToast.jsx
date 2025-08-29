import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import Icon from '../AppIcon';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((notification) => {
    const id = Date.now() + Math.random();
    const newNotification = {
      id,
      type: 'info',
      duration: 5000,
      ...notification,
    };

    setNotifications(prev => [...prev, newNotification]);

    if (newNotification?.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, newNotification?.duration);
    }

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev?.filter(notification => notification?.id !== id));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const value = {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
    success: (message, options = {}) => addNotification({ ...options, type: 'success', message }),
    error: (message, options = {}) => addNotification({ ...options, type: 'error', message }),
    warning: (message, options = {}) => addNotification({ ...options, type: 'warning', message }),
    info: (message, options = {}) => addNotification({ ...options, type: 'info', message }),
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

const NotificationContainer = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div className="fixed top-20 right-4 z-1200 space-y-2 max-w-sm w-full">
      {notifications?.map((notification) => (
        <NotificationToast
          key={notification?.id}
          notification={notification}
          onClose={() => removeNotification(notification?.id)}
        />
      ))}
    </div>
  );
};

const NotificationToast = ({ notification, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 150);
  };

  const getNotificationStyles = () => {
    switch (notification?.type) {
      case 'success':
        return {
          bg: 'bg-success',
          text: 'text-success-foreground',
          icon: 'CheckCircle',
        };
      case 'error':
        return {
          bg: 'bg-error',
          text: 'text-error-foreground',
          icon: 'XCircle',
        };
      case 'warning':
        return {
          bg: 'bg-warning',
          text: 'text-warning-foreground',
          icon: 'AlertTriangle',
        };
      default:
        return {
          bg: 'bg-accent',
          text: 'text-accent-foreground',
          icon: 'Info',
        };
    }
  };

  const styles = getNotificationStyles();

  return (
    <div
      className={`
        ${styles?.bg} ${styles?.text} p-4 rounded-md shadow-elevation-2 border
        transform transition-all duration-150 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <div className="flex items-start space-x-3">
        <Icon name={styles?.icon} size={20} className="flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          {notification?.title && (
            <div className="font-medium text-sm mb-1">{notification?.title}</div>
          )}
          <div className="text-sm opacity-90">{notification?.message}</div>
        </div>
        <button
          onClick={handleClose}
          className="flex-shrink-0 p-1 hover:bg-black/10 rounded-sm transition-colors"
          aria-label="Close notification"
        >
          <Icon name="X" size={16} />
        </button>
      </div>
    </div>
  );
};

export default NotificationToast;