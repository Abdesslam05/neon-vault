import React from 'react';

const Backups = () => (
  <div className="card space-y-2">
    <p className="font-semibold">Backups</p>
    <p className="text-white/70 text-sm">
      Hook up your own backup destination. For now, export your encrypted Mongo collection or
      snapshot the database.
    </p>
  </div>
);

export default Backups;
