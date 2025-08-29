import React from 'react';


const LoadingOverlay = ({ 
  isLoading = false, 
  message = 'Loading...', 
  progress = null,
  size = 'default',
  overlay = true 
}) => {
  if (!isLoading) return null;

  const sizeClasses = {
    sm: 'w-4 h-4',
    default: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const LoadingSpinner = ({ className = '' }) => (
    <div className={`${sizeClasses?.[size]} ${className}`}>
      <div className="animate-spin rounded-full border-2 border-muted border-t-primary h-full w-full" />
    </div>
  );

  const LoadingContent = () => (
    <div className="flex flex-col items-center justify-center space-y-4">
      <LoadingSpinner />
      {message && (
        <div className="text-sm text-muted-foreground text-center max-w-xs">
          {message}
        </div>
      )}
      {progress !== null && (
        <div className="w-48 bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
          <div className="text-xs text-muted-foreground mt-2 text-center">
            {Math.round(progress)}%
          </div>
        </div>
      )}
    </div>
  );

  if (!overlay) {
    return <LoadingContent />;
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-1100 flex items-center justify-center">
      <div className="bg-card p-8 rounded-lg shadow-elevation-3 border">
        <LoadingContent />
      </div>
    </div>
  );
};

export const LoadingSpinner = ({ size = 'default', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    default: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  return (
    <div className={`${sizeClasses?.[size]} ${className}`}>
      <div className="animate-spin rounded-full border-2 border-muted border-t-primary h-full w-full" />
    </div>
  );
};

export const InlineLoader = ({ message = 'Loading...', size = 'sm' }) => {
  return (
    <div className="flex items-center space-x-2 text-muted-foreground">
      <LoadingSpinner size={size} />
      <span className="text-sm">{message}</span>
    </div>
  );
};

export const TableLoader = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows })?.map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4">
          {Array.from({ length: columns })?.map((_, colIndex) => (
            <div
              key={colIndex}
              className="h-4 bg-muted rounded animate-pulse"
              style={{ width: `${Math.random() * 40 + 60}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export const CardLoader = () => {
  return (
    <div className="bg-card p-6 rounded-md border space-y-4">
      <div className="h-6 bg-muted rounded animate-pulse w-3/4" />
      <div className="space-y-2">
        <div className="h-4 bg-muted rounded animate-pulse w-full" />
        <div className="h-4 bg-muted rounded animate-pulse w-5/6" />
        <div className="h-4 bg-muted rounded animate-pulse w-4/6" />
      </div>
    </div>
  );
};

export default LoadingOverlay;