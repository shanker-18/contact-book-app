import React from 'react';
import { Loader2 } from 'lucide-react';

// Loading Spinner Component
export const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <Loader2 
        className={`animate-spin text-blue-600 ${sizeClasses[size]}`}
      />
    </div>
  );
};

// Loading Skeleton for Contact Card
export const ContactSkeleton = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border animate-pulse">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="h-5 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2 mb-1"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
        </div>
        <div className="w-8 h-8 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

// Loading Skeleton for Contact List
export const ContactListSkeleton = ({ count = 5 }) => {
  return (
    <div className="space-y-4">
      {[...Array(count)].map((_, index) => (
        <ContactSkeleton key={index} />
      ))}
    </div>
  );
};

// Full Page Loading Component
export const PageLoading = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[50vh] space-y-4">
      <LoadingSpinner size="lg" />
      <p className="text-gray-600 text-lg">{message}</p>
    </div>
  );
};

// Button Loading State
export const ButtonLoading = ({ children, isLoading, ...props }) => {
  return (
    <button 
      {...props} 
      disabled={isLoading || props.disabled}
      className={`${props.className} ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
    >
      {isLoading && <LoadingSpinner size="sm" className="mr-2" />}
      {children}
    </button>
  );
};

export default {
  LoadingSpinner,
  ContactSkeleton,
  ContactListSkeleton,
  PageLoading,
  ButtonLoading,
};
