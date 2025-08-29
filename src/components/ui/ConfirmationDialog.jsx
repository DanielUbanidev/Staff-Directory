import React, { createContext, useContext, useState, useCallback } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const ConfirmationContext = createContext();

export const useConfirmation = () => {
  const context = useContext(ConfirmationContext);
  if (!context) {
    throw new Error('useConfirmation must be used within a ConfirmationProvider');
  }
  return context;
};

export const ConfirmationProvider = ({ children }) => {
  const [dialog, setDialog] = useState(null);

  const confirm = useCallback((options) => {
    return new Promise((resolve) => {
      setDialog({
        ...options,
        onConfirm: () => {
          setDialog(null);
          resolve(true);
        },
        onCancel: () => {
          setDialog(null);
          resolve(false);
        },
      });
    });
  }, []);

  const value = {
    confirm,
    closeDialog: () => setDialog(null),
  };

  return (
    <ConfirmationContext.Provider value={value}>
      {children}
      {dialog && <ConfirmationDialog {...dialog} />}
    </ConfirmationContext.Provider>
  );
};

const ConfirmationDialog = ({
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'default',
  icon = null,
  onConfirm,
  onCancel,
  details = null,
  loading = false,
}) => {
  const getDialogStyles = () => {
    switch (type) {
      case 'destructive':
        return {
          iconName: 'AlertTriangle',
          iconColor: 'text-error',
          confirmVariant: 'destructive',
        };
      case 'warning':
        return {
          iconName: 'AlertCircle',
          iconColor: 'text-warning',
          confirmVariant: 'warning',
        };
      case 'success':
        return {
          iconName: 'CheckCircle',
          iconColor: 'text-success',
          confirmVariant: 'success',
        };
      default:
        return {
          iconName: 'HelpCircle',
          iconColor: 'text-accent',
          confirmVariant: 'default',
        };
    }
  };

  const styles = getDialogStyles();
  const displayIcon = icon || styles?.iconName;

  const handleBackdropClick = (e) => {
    if (e?.target === e?.currentTarget && !loading) {
      onCancel();
    }
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape' && !loading) {
      onCancel();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-1100 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="bg-card rounded-lg shadow-elevation-3 border max-w-md w-full animate-fade-in">
        {/* Header */}
        <div className="flex items-start space-x-4 p-6 pb-4">
          {displayIcon && (
            <div className={`flex-shrink-0 ${styles?.iconColor}`}>
              <Icon name={displayIcon} size={24} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground">
              {message}
            </p>
          </div>
        </div>

        {/* Details */}
        {details && (
          <div className="px-6 pb-4">
            <div className="bg-muted p-3 rounded-md text-sm text-muted-foreground">
              {details}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 p-6 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </Button>
          <Button
            variant={styles?.confirmVariant}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationDialog;