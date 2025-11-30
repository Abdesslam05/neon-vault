import React from 'react';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();
  return (
    <div className="card space-y-3 max-w-xl">
      <p className="font-semibold">Profile</p>
      <div className="space-y-2 text-sm">
        <p>Email: {user?.email}</p>
        <p>Name: {user?.name}</p>
        <p>2FA: {user?.twoFactorEnabled ? 'Enabled' : 'Disabled'}</p>
      </div>
    </div>
  );
};

export default Profile;
