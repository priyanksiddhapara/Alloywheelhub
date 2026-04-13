// client/src/components/DebugAuth.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';

const DebugAuth = () => {
  const { user, isAdmin, loading, isAuthenticated } = useAuth();
  
  return (
    <div className="fixed bottom-4 right-4 bg-gray-900 text-white p-4 rounded-lg shadow-lg text-xs z-50">
      <div className="font-bold mb-2">Auth Debug Info:</div>
      <div>Loading: {loading ? 'true' : 'false'}</div>
      <div>Authenticated: {isAuthenticated ? 'true' : 'false'}</div>
      <div>Is Admin: {isAdmin ? 'true' : 'false'}</div>
      <div>User: {user ? user.name : 'null'}</div>
      <div>Token: {localStorage.getItem('token') ? 'present' : 'missing'}</div>
      <div>UserRole: {localStorage.getItem('userRole') || 'null'}</div>
    </div>
  );
};

export default DebugAuth;