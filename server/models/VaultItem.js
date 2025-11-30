import mongoose from 'mongoose';

const passwordSchema = new mongoose.Schema(
  {
    cipherText: { type: String, required: true },
    iv: { type: String, required: true },
    authTag: { type: String, required: true },
  },
  { _id: false },
);

const vaultItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true },
    url: { type: String },
    username: { type: String },
    password: { type: passwordSchema, required: true },
    category: { type: String, default: 'General' },
    icon: { type: String, default: '🔐' },
    strength: { type: Number, default: 0 },
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },
    lastViewedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model('VaultItem', vaultItemSchema);
