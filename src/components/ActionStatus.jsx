import React from 'react';
import { Loader2, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

const ActionStatus = ({ 
  status, 
  children, 
  onRetry,
  variant = 'default',
  pendingText = 'Processing...',
  successText = 'Success!',
  errorText = 'Error occurred'
}) => {
  if (status === 'pending') {
    return (
      <div className={`flex items-center justify-center gap-2 p-3 rounded-md ${
        variant === 'modal' ? 'bg-surface' : 'bg-white/10'
      }`}>
        <Loader2 className="w-4 h-4 animate-spin text-accent" />
        <span className="text-sm">{pendingText}</span>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className={`flex items-center justify-center gap-2 p-3 rounded-md ${
        variant === 'modal' ? 'bg-success/20' : 'bg-success/10'
      } border border-success/30`}>
        <CheckCircle className="w-4 h-4 text-success" />
        <span className="text-sm text-success">{successText}</span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="space-y-2">
        <div className={`flex items-center justify-center gap-2 p-3 rounded-md ${
          variant === 'modal' ? 'bg-error/20' : 'bg-error/10'
        } border border-error/30`}>
          <XCircle className="w-4 h-4 text-error" />
          <span className="text-sm text-error">{errorText}</span>
        </div>
        {onRetry && (
          <button 
            onClick={onRetry}
            className="w-full btn-secondary text-xs flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-3 h-3" />
            Try Again
          </button>
        )}
      </div>
    );
  }

  return children;
};

export default ActionStatus;