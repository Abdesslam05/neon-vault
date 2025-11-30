import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    masterPasswordHash: { type: String, required: true },
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorSecret: { type: String },
    autoLockMinutes: { type: Number, default: 10 },
    trashRetentionDays: { type: Number, default: 30 },
    categories: [{ type: String }],
    lastActive: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model('User', userSchema);
