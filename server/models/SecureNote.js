import mongoose from 'mongoose';

const encryptedField = new mongoose.Schema(
  {
    cipherText: { type: String, required: true },
    iv: { type: String, required: true },
    authTag: { type: String, required: true },
  },
  { _id: false },
);

const secureNoteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    content: { type: encryptedField, required: true },
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },
    tags: [{ type: String }],
  },
  { timestamps: true },
);

export default mongoose.model('SecureNote', secureNoteSchema);
